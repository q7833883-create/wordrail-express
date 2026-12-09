import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {realpath,stat} from 'node:fs/promises';
import {extname,isAbsolute,relative,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const host='127.0.0.1';
const arg=process.argv.indexOf('--port');
const raw=arg<0?'4173':process.argv[arg+1]??'';
if (!/^\d{1,5}$/.test(raw)||Number(raw)>65535) {
 console.error('Usage: node tools/serve-dist.mjs [--port 4173]');
 process.exit(1);
}
let root;
try {
 root=await realpath(fileURLToPath(new URL('../dist/',import.meta.url)));
 if (!(await stat(resolve(root,'index.html'))).isFile()) throw new Error('No index');
} catch {
 console.error('dist/index.html is missing. Unzip the complete package, or run npm ci then npm run build.');
 process.exit(1);
}
const mime={
 '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8',
 '.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp',
 '.mp3':'audio/mpeg','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8','.wasm':'application/wasm',
};
const send=(res,code,message)=>{res.writeHead(code,{'Content-Type':'text/plain; charset=utf-8'});res.end(message)};
const server=createServer(async(req,res)=>{
 if (req.method!=='GET'&&req.method!=='HEAD') {res.setHeader('Allow','GET, HEAD');return send(res,405,'Method Not Allowed');}
 try {
  const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
  const file=await realpath(resolve(root,'.'+(pathname.endsWith('/')?pathname+'index.html':pathname)));
  const rel=relative(root,file);
  if (!rel||rel==='..'||rel.startsWith('..'+sep)||isAbsolute(rel)) return send(res,404,'Not Found');
  const meta=await stat(file);if (!meta.isFile()) return send(res,404,'Not Found');
  res.writeHead(200,{'Content-Type':mime[extname(file).toLowerCase()]??'application/octet-stream','Content-Length':meta.size,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')return res.end();
  const stream=createReadStream(file);stream.on('error',()=>res.destroy());stream.pipe(res);
 } catch {send(res,404,'Not Found');}
});
server.on('error',err=>{
 console.error(err.code==='EADDRINUSE'?'Port in use. Try: node tools/serve-dist.mjs --port 4180':err.message);
 process.exitCode=1;
});
server.listen(Number(raw),host,()=>console.log('Wordrail preview: http://'+host+':'+server.address().port+'/ (Ctrl+C to stop)'));
