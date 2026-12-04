import {readFile, readdir, stat} from 'node:fs/promises';
import {resolve, dirname, join} from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const html = await readFile(join(dist, 'index.html'), 'utf8');
let checks=0;
function check(value,message){assert.ok(value,message);checks++;}
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
check(new Set(ids).size===ids.length,'IDs must be unique');
for(const id of ['inicio','o-jogo','racas','bestiario','galeria','atualizacoes','download'])check(ids.includes(id),`Missing ${id}`);
for(const [,id] of html.matchAll(/href="#([^"]+)"/g))check(ids.includes(id),`Broken anchor ${id}`);
const publicRefs = [...html.matchAll(/(?:src|href|data-full)="([^"]+)"/g)].map(m=>m[1]).filter(s=>!s.startsWith('#')&&!s.includes(':'));
for(const ref of publicRefs)check((await stat(join(dist,ref))).isFile(),`Missing file ${ref}`);
for(const image of html.matchAll(/<img\b[^>]*>/g))check(/\balt="[^"]*"/.test(image[0]),'Image requires alt');
const releases=JSON.parse(await readFile(join(dist,'releases.json'),'utf8'));
check(releases.distribution_authorized===false&&releases.downloads.length===0,'Internal builds must remain unavailable');
check(/class="button unavailable"[^>]*disabled/.test(html),'Download must be disabled');
check(!/<(?:iframe|form)\b/.test(html),'No accounts or embedded trackers');
check(html.includes('prefers-reduced-motion')||(await readFile(join(dist,'styles.css'),'utf8')).includes('prefers-reduced-motion'),'Reduced motion');
let bytes=0;
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=join(dir,e.name);if(e.isDirectory()){await walk(p);continue;}const buf=await readFile(p);bytes+=buf.length;check(!/\.(?:exe|dll|zip|blend|pxo|sav|env)$/i.test(e.name),`Forbidden payload ${e.name}`);if(/\.(?:html|css|js|json|txt|xml)$/.test(e.name))check(!/(?:\/Users\/|C:\\\\|gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|BEGIN .*PRIVATE KEY)/.test(buf.toString()),'Private data pattern in public file');}}
await walk(dist);
check(bytes<2_000_000,'Static portal must stay below 2 MB');
console.log(JSON.stringify({result:'passed',checks,public_bytes:bytes,authorized_downloads:releases.downloads.length},null,2));
