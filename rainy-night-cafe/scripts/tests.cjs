const {buildSync} = require('esbuild');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const dir = fs.mkdtempSync(require('node:os').tmpdir()+'/cafe-');
const outfile = dir+'/test.cjs';
try {
 buildSync({stdin:{contents:['simulation','recipes','i18n','endless','layout','navigation'].map(m=>'export * from "./src/'+m+'"').join(';'),resolveDir:process.cwd()},platform:'node',bundle:true,outfile});
 for (const file of fs.readdirSync('scripts').filter(x=>x.endsWith('.test.cjs'))) execFileSync(process.execPath,['scripts/'+file,outfile],{stdio:'inherit'});
} finally {fs.rmSync(dir,{recursive:true})}
