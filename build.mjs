import {mkdir, readFile, writeFile, cp} from 'node:fs/promises';
// Domínio canônico fixo: não depende do endereço automático do provedor.
const origin = 'https://escoladepiscineiros.academianinja.com.br';
await mkdir('dist', {recursive:true});
for (const path of ['index.html', 'privacidade/index.html', 'termos/index.html']) {
  const text = await readFile(path, 'utf8');
  await mkdir('dist/' + (path.includes('/') ? path.slice(0,path.lastIndexOf('/')) : ''), {recursive:true});
  await writeFile('dist/' + path, text);
}
for (const path of ['style.css','script.js','favicon.svg']) await cp(path,'dist/'+path);
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/privacidade/','/termos/'].map(p=>'<url><loc>'+origin+p+'</loc></url>').join('')+'</urlset>\n');
console.log('Website generated in dist for '+origin);
