import { readFile, writeFile, mkdir } from 'node:fs/promises';
const source = await readFile('UI FOR HERO.txt', 'utf8');
const start = source.indexOf('(function()');
const end = source.indexOf('function $w()');
if(start < 0 || end < start) throw new Error('Supplied hero bundle boundaries changed');
// Preserve the supplied renderer and bundled licence notices; omit its unrelated site UI.
const scene = source.slice(start,end).replace('new ie(197640)', 'new ie(0)').replaceAll('Math.min(window.devicePixelRatio, 2)', 'Math.min(window.devicePixelRatio, 1.5)');
await mkdir('public/hero',{recursive:true});
await writeFile('public/hero/scene.js',scene+`\nlet scene;try{scene=new jw(document.getElementById('valley'),()=>{},()=>{});window.addEventListener('message',event=>{if(event.source!==parent)return;if(event.data?.type==='pointer')scene.handlePointerMove({clientX:event.data.x*innerWidth,clientY:event.data.y*innerHeight});});window.addEventListener('pagehide',()=>scene.dispose());}catch(error){console.warn('Hero WebGL unavailable',error);}\n`);
await writeFile('public/hero/index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; img-src data: blob:; connect-src 'none'"><title>HydBuilders animated landscape</title><style>html,body,#valley,.js-canvas-container{margin:0;width:100%;height:100%;overflow:hidden;background:#000}canvas{display:block;width:100%!important;height:100%!important;filter:grayscale(1) sepia(1) saturate(4) hue-rotate(18deg)}.lil-gui{display:none!important}</style></head><body><div id="valley"><div class="js-canvas-container"></div></div><script src="./scene.js"></script></body></html>`);
console.log('Prepared supplied WebGL hero scene.');
