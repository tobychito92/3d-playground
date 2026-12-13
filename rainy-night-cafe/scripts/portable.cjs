// Bundle the shipped game, including local art and licenses, as a self-contained HTML file.
const fs=require('node:fs');
const read=file=>fs.readFileSync(file,'utf8');
const mime={ttf:'font/ttf',woff:'font/woff',wav:'audio/wav',mp3:'audio/mpeg',glb:'model/gltf-binary',png:'image/png',webp:'image/webp'};
const assets=new Map();
function embed(path){
  if(!assets.has(path)){
    const type=mime[path.split('.').pop()];
    if(!type)throw Error('No MIME type for '+path);
    assets.set(path,'data:'+type+';base64,'+fs.readFileSync(path).toString('base64'));
  }
  return assets.get(path);
}
let html=read('index.html')
 .replace(/<script src="https:[^>]+><\/script>/g,'')
 .replace(/<link rel="stylesheet" href="([^"?]+)(?:\?[^"]*)?">/g,(_,file)=>'<style>'+read(file)+'</style>')
 .replace(/<script( type="module")? src="([^"?]+)(?:\?[^"]*)?"><\/script>/g,(_,type,file)=>'<script'+(type||'')+'>'+read(file).replace(/<\/script/gi,'<\\/script')+'</script>')
 .replace(/assets\/(?:audio|models|textures|fonts)\/[a-zA-Z0-9_-]+\.\w+/g,embed);
const license=['LICENSES.txt','assets/fonts/OFL.txt','assets/fonts/CafeHKLocal-LICENSE.txt','node_modules/three/LICENSE'].map(read).join('\n');
html=html.replace('</body>',()=>'<template id="licenses">'+license.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template></body>');
fs.writeFileSync(process.argv[2]||'dist/cafe.html',html);
console.log('Packaged',assets.size,'assets');
