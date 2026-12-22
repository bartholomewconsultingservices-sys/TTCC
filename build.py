from pathlib import Path
import base64,json,mimetypes
root=Path('dist')
assets={}
for path in root.iterdir():
 if path.is_file():
  assets['/'+path.name]=[mimetypes.guess_type(path.name)[0],base64.b64encode(path.read_bytes()).decode()]
out=root/'server/index.js';out.parent.mkdir(exist_ok=True)
out.write_text(Path('worker/api.mjs').read_text()+'\nconst assets = '+json.dumps(assets)+''';
export default {async fetch(request,env) {
  const path = new URL(request.url).pathname;
  if (path === '/api/calendar') return calendar(request,env.DB,env);
  const asset = assets[path==='/' ? '/index.html' : path];
  if (!asset) return new Response('Page not found',{status:404});
  return new Response(Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0)),{headers:{'Content-Type':asset[0]}});
}};
''')
