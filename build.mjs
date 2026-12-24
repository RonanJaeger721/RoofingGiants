import {mkdir, copyFile, cp, readFile, writeFile} from 'node:fs/promises';
import {origin, pages, metadata} from './seo.js';
import {pageMarkup} from './app.js';

const escape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const template = await readFile('index.html','utf8');
await mkdir('dist',{recursive:true});
for (const file of ['styles.css','app.js','seo.js','favicon.svg']) await copyFile(file,'dist/'+file);
await cp('assets','dist/assets',{recursive:true});

for (const [path,page] of Object.entries(pages)) {
  const {title,url,tags,schema} = metadata(path);
  const head = [
    `<title>${escape(title)}</title>`,
    `<link rel="canonical" href="${url}">`,
    ...Object.entries(tags).map(([key,value]) =>
      `<meta ${key.startsWith('og:')?'property':'name'}="${key}" content="${escape(value)}">`),
    `<script id="structured-data" type="application/ld+json">${schema}</script>`
  ].join('\n  ');
  const html = template.replace('<!--metadata-->',()=>head)
    .replace('<!--brand-->',page.kind||'portal')
    .replace('<!--path-->',path)
    .replace('<!--content-->',()=>pageMarkup(path));
  const directory = 'dist'+path;
  await mkdir(directory,{recursive:true});
  await writeFile(directory+'/index.html',html);
}

const urls = Object.keys(pages).map(path=>`  <url><loc>${origin+path}</loc></url>`).join('\n');
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
console.log('Built '+Object.keys(pages).length+' pages and sitemap.');
