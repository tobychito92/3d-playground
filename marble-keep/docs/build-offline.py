"""Build one self-contained local HTML including campaign and duel. Requires esbuild JS API."""
from pathlib import Path
import json,subprocess,base64,tempfile,re,sys,shutil
game=Path(__file__).resolve().parent.parent
repo=game.parent
module=sys.argv[1]
out=Path(sys.argv[2]).resolve()
out.parent.mkdir(parents=True,exist_ok=True)
formats={"mp3":"audio/mpeg","wav":"audio/wav","glb":"model/gltf-binary","webp":"image/webp","ttf":"font/ttf"}
def data(path):
    mime=formats[path.suffix[1:]]
    return "data:"+mime+";base64,"+base64.b64encode(path.read_bytes()).decode()
def script(s):
    return re.sub(r"</script",lambda _: r"<\/script",s,flags=re.I)
def convert(s):
    for p in game.iterdir():
        if p.suffix[1:] in formats:
            s=s.replace('"./'+p.name+'"','globalThis.__mkAsset("'+p.name+'")')
    for a,b in [
        ('fetch(`./sfx_${name}.wav`)','fetch(globalThis.__mkAsset(`sfx_${name}.wav`))'),
        ('loader.loadAsync(`./${name}.glb`)','loader.loadAsync(globalThis.__mkAsset(`${name}.glb`))'),
        ('"./duel.html?lang="','"?mode=duel&lang="')
    ]:s=s.replace(a,b)
    return s
def styles(s):
    return re.sub(r"url\(['\"]\./([^\)'\"]+)['\"]\)",lambda m:'url("'+data(game/m[1])+'")',s)
with tempfile.TemporaryDirectory(prefix="marble-build-") as tmp:
    tmp=Path(tmp)
    for p in game.glob("*.mjs"):
        if not p.name.endswith(".test.mjs"):(tmp/p.name).write_text(convert(p.read_text()))
    cmd=r"""
const eb=require(process.argv[1]), path=require('node:path'), dir=process.argv[2], vendor=process.argv[3];
eb.buildSync({entryPoints:[path.join(dir,'game.mjs'),path.join(dir,'duel.mjs')],outdir:dir,entryNames:'[name]-offline',bundle:true,format:'iife',minify:true,legalComments:'none',alias:{'three/addons':path.join(vendor,'examples/jsm'),'three':path.join(vendor,'build/three.module.js')}});
"""
    subprocess.run(["node","-e",cmd,module,str(tmp),str(repo/"vendor/three")],check=True)
    play=(game/"index.html").read_text()
    duel=(game/"duel.html").read_text()
    play_css=styles(re.search(r"<style>(.*?)</style>",play,re.S)[1]+(game/"v2.css").read_text())
    duel_css=(game/"duel.css").read_text()
    body_duel=re.search(r"<body>(.*)<noscript>",duel,re.S)[1].replace('href="./"','href="?"')
    body_play="<div id='game-wrap'><canvas id='game-canvas'></canvas><div id='ui-root'></div></div>"
    assets={p.name:data(p) for p in game.iterdir() if p.suffix[1:] in formats and p.suffix!=".ttf"}
    setup=(repo/"shared/3d-start.js").read_text().replace('new URL("../", document.currentScript.src).href','new URL("?", window.location.href).href')
    common_css=(repo/"shared/game-pause.css").read_text()
    shared=(repo/"shared/game-pause.mjs").read_text()
    assets_json=json.dumps(assets,ensure_ascii=True,separators=(",",":"))
    pieces=[
     '<!doctype html><html lang="zh-Hant" data-arcade-game="marble"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="Offline Marble Keep 2.0"><title>彈珠守城 2.0 · Marble Keep</title><style>',common_css,'</style></head><body><noscript>Marble Keep requires JavaScript and WebGL 2.</noscript><script>',
     'const __duel=new URLSearchParams(location.search).get("mode")==="duel";',
     'document.documentElement.dataset.arcadeGame=__duel?"duel":"marble";',
     'const localAssets='+assets_json+';globalThis.__mkAsset=k=>localAssets[k];',
     'const __style=document.createElement("style");__style.textContent=__duel?'+json.dumps(duel_css)+':'+json.dumps(play_css)+';document.head.append(__style);',
     'document.body.insertAdjacentHTML("beforeend",__duel?'+json.dumps(body_duel)+':'+json.dumps(body_play)+');',
     script(setup),';if(__duel){',script((tmp/"duel-offline.js").read_text()),'}else{',script((tmp/"game-offline.js").read_text()),'}</script><script type="module">',script(shared),'</script>',
     '<!-- Source and license notices are included in the upgrade ZIP. MIT-licensed Three.js; preserve its license with redistributions.\n',
     (repo/"vendor/three/LICENSE").read_text().replace("-->","—>"),'\n', (game/"LICENSES.txt").read_text().replace("-->","—>"),'\n', (game/"OFL.txt").read_text().replace("-->","—>"),'\n--></body></html>'
    ]
    out.write_text("".join(pieces))
    print(out.name,out.stat().st_size)
