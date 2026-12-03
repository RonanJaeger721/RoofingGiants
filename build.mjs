import {mkdir,copyFile,cp,readFile,writeFile} from 'node:fs/promises';
await mkdir('dist',{recursive:true});
for(const file of ['index.html','styles.css','app.js','favicon.svg'])await copyFile(file,'dist/'+file);
await cp('assets','dist/assets',{recursive:true});
const base=await readFile('index.html','utf8');
for(const [route,title,description]of [['roofing','Roofing Giants | Complex roofs. Built with precision.','Roof installations, upgrades, replacements and maintenance for homes, institutions and commercial projects.'],['ceiling','Ceiling Giants | A different kind of looking up.','Gypsum, PVC, suspended, acoustic and decorative stretch ceilings with Ceiling Giants, Harare.']]){await mkdir('dist/'+route,{recursive:true});await writeFile('dist/'+route+'/index.html',base.replace(/<title>.*?<\/title>/,`<title>${title}</title>`).replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${description}">`));}
console.log('Built three routes and local assets in dist/.');
