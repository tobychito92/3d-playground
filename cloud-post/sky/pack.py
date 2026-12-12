"""Build a self-contained file for local, offline play without npm."""
import re, sys, json, base64
from pathlib import Path

here=Path(__file__).absolute().parent
vendor=here.parents[1]/'vendor'/'three'
files={'three':vendor/'build/three.module.js','three-core':vendor/'build/three.core.js',
       'three/addons/utils/BufferGeometryUtils.js':vendor/'examples/jsm/utils/BufferGeometryUtils.js'}
files.update({'sky/'+f.name:f for f in here.glob('*.js')})
def data(b,mime):
    return 'data:'+mime+';base64,'+base64.b64encode(b).decode()
def asset(path):
    f=here/path
    return data(f.read_bytes(),{'.ttf':'font/ttf','.mp3':'audio/mpeg','.wav':'audio/wav'}[f.suffix])
def js(f):
    s=f.read_text().replace("'./three.core.js'","'three-core'")
    s=re.sub(r"""from ['"]\./(\w+\.js)['"]""",r"from 'sky/\1'",s)
    if f.name=='main.js':
        bank={p.stem[4:]:asset(p) for p in (here.parent/'assets/audio').glob('sfx_*.wav')}
        s=s.replace("'../assets/audio/sfx_'+k+'.wav'",'('+json.dumps(bank)+')[k]')
        s=s.replace('../assets/audio/bgm_sky_post.mp3',asset('../assets/audio/bgm_sky_post.mp3'))
        s=s.replace('href="../"','href="https://tobychito92.github.io/3d-playground/cloud-post/"')
    return data(s.encode(),'text/javascript')
def inline(match):
    css=(here/match[1]).read_text()
    return '<style>'+re.sub(r'url\((.*?\.ttf)\)',lambda m:'url('+asset(m[1])+')',css)+'</style>'
html=(here/'index.html').read_text().replace('href="../"','href="https://tobychito92.github.io/3d-playground/cloud-post/"')
html=re.sub(r'<link rel="stylesheet" href="(\w+.css)">',inline,html)
html=re.sub('<script type="importmap">.*?</script>',lambda _:'<script type="importmap">'+json.dumps({'imports':{k:js(v) for k,v in files.items()}})+'</script>',html)
html=html.replace('src="main.js">',">import 'sky/main.js';")
notices=[vendor/'LICENSE',here.parent/'assets/fonts/OFL.txt',here.parent/'LICENSES.txt']
Path(sys.argv[1]).write_text(html+'\n<!--\n'+'\n'.join(p.read_text() for p in notices)+'\n-->')
