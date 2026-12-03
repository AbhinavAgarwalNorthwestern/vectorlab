let runtime;
const version='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
self.onmessage=async ({data})=>{try{
 if(!runtime){postMessage({type:'status',text:'Downloading Python runtime (first run only)…'});importScripts(version+'pyodide.js');runtime=await loadPyodide({indexURL:version});await runtime.loadPackage('sqlite3')}
 postMessage({type:'status',text:'Executing tests…'});runtime.globals.set('_payload',JSON.stringify(data));
 let result=await runtime.runPythonAsync(`
import json, math, sqlite3, traceback, contextlib, io
p=json.loads(_payload)
def equal(a,b):
    if isinstance(a,bool) or isinstance(b,bool): return type(a)==type(b) and a==b
    if isinstance(a,(float,int)) and isinstance(b,(float,int)): return math.isclose(a,b,rel_tol=1e-7,abs_tol=1e-8)
    if isinstance(a,(list,tuple)) and isinstance(b,(list,tuple)): return len(a)==len(b) and all(equal(x,y) for x,y in zip(a,b))
    if isinstance(a,dict) and isinstance(b,dict): return a.keys()==b.keys() and all(equal(a[k],b[k]) for k in a)
    return a==b
logs=[]; passed=0
for i,case in enumerate(p['cases'],1):
    try:
        if p['language']=='sql':
            with sqlite3.connect(':memory:') as conn:
                conn.executescript(case['setup'])
                conn.execute('PRAGMA query_only=ON')
                actual=conn.execute(p['code']).fetchall()
        else:
            ns={'__name__':'__main__'}; buffer=io.StringIO()
            with contextlib.redirect_stdout(buffer), contextlib.redirect_stderr(buffer):
                exec(p['code'],ns)
                actual=ns['solve'](*case['args'])
            if buffer.getvalue(): logs.append('Output: '+buffer.getvalue()[:2000])
        ok=equal(actual,case['expected']); passed+=int(ok)
        logs.append(('PASS' if ok else 'FAIL')+f' · Test {i}'+('' if ok else f'\\nExpected: {case["expected"]!r}\\nReceived: {actual!r}'))
    except Exception as e:
        logs.append(f'ERROR · Test {i}: {type(e).__name__}: {e}')
logs.append(f'\\n{passed}/{len(p["cases"])} tests passed.')
json.dumps({'type':'result','pass':passed==len(p['cases']),'text':'\\n'.join(logs)})
`);postMessage(JSON.parse(result))
}catch(e){postMessage({type:'result',pass:false,text:'Runtime could not execute: '+String(e)+'\nCheck your internet connection and try again.'})}}
