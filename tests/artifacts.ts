// Independent artifact checks in addition to the kit's repository/transcript preflight.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { buildDossier } from '../vendor/makefun-game.ts';
const root=process.cwd(),a=path.join(root,'out-a'),b=path.join(root,'out-b');
function tree(dir){let items=[];for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);assert(!e.isSymbolicLink(),'No symlinks');const s=fs.statSync(p);assert((s.mode&0o044)===0o044,'Group and other readable: '+p);items.push(p);if(e.isDirectory())items.push(...tree(p));}return items;}
const files=tree(a).filter(p=>fs.statSync(p).isFile());let hashes=[];
for(const f of files){const rel=path.relative(a,f),v=fs.readFileSync(f);assert(v.equals(fs.readFileSync(path.join(b,rel))),'Different output '+rel);hashes.push({path:rel,bytes:v.length,sha256:crypto.createHash('sha256').update(v).digest('hex')});}
assert.equal(files.length,tree(b).filter(p=>fs.statSync(p).isFile()).length);
const caps={text_max_bytes:163840,screenshots:{max:4,max_bytes:262144},game_max_files:993,game_max_bytes:50331648,game_path_max_bytes:1000};
assert(Buffer.from(buildDossier(a,caps)).equals(fs.readFileSync(path.join(a,'dossier.json'))));
const doc=JSON.parse(fs.readFileSync(path.join(a,'dossier.json'),'utf8'));assert(Buffer.byteLength(doc.text)<=163840);assert(fs.statSync(path.join(a,'dossier.json')).size<=1572864);
const gameItems=tree(path.join(a,'game'));const bytes=gameItems.filter(p=>fs.statSync(p).isFile()).reduce((n,p)=>n+fs.statSync(p).size,0);assert(gameItems.length<=993);assert(bytes<=50331648);assert(gameItems.every(p=>Buffer.byteLength(path.relative(path.join(a,'game'),p))<=1000));assert(fs.statSync(path.join(a,'game/index.html')).size<=1048576);
const kit='/home/hatch/workspace/makefun/soccer-kit-v2/best-soccer-game-20261207-1600-kit';assert(fs.readFileSync('vendor/makefun-game.ts').equals(fs.readFileSync(path.join(kit,'starter/vendor/makefun-game.ts'))));assert(fs.readFileSync('LICENSE').equals(fs.readFileSync(path.join(kit,'starter/LICENSE'))));
const requirements=JSON.parse(fs.readFileSync('requirements.json','utf8'));const badgeLines=requirements.how_to_submit.readme_template.split('\n').filter(x=>x.startsWith('[!['));assert(badgeLines.every(x=>fs.readFileSync('README.md','utf8').includes(x)));
const result={status:'PASS',identicalFiles:files.length,totalOutputEntries:tree(a).length,gameEntries:gameItems.length,gameBytes:bytes,dossierBytes:fs.statSync(path.join(a,'dossier.json')).size,dossierTextBytes:Buffer.byteLength(doc.text),vendorUnchanged:true,licenseUnchanged:true,badgesExact:true,hashes};fs.writeFileSync('qa/artifact-validation.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
