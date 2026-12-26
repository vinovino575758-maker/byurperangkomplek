# Jalankan di folder sumber:  npm install  lalu  python3 build.py
# Hasil: ../index.html, satu file, bisa dimain tanpa internet (plus PeerJS online bila tersedia).
import base64, json, re, subprocess, os
def run(*a): subprocess.run(['npx','esbuild',*a], check=True, shell=os.name=='nt')

# 1. karakter (TypeScript) -> satu variabel BYURKarakter
run('karakter/index.ts','--bundle','--format=esm','--external:three','--external:three/*','--outfile=.k.mjs','--log-level=warning')
k=open('.k.mjs').read()
alias=''.join(f'const {n}=THREE;' for n in re.findall(r'import \* as (\w+) from "three";',k) if n!='THREE')
alias+=''.join(f'const {b}={a};' for a,b in re.findall(r'(\w+) as (\w+)',' '.join(re.findall(r'^import \{.*\}.*$',k,re.M))))
k=re.sub(r'^import .*?;$','',k,flags=re.M)
k=re.sub(r'^export \{\s*rig\s*\};$','return { rig };',k,flags=re.M)

# 2. gabung kode game + qrcode-generator asli
code='\n'.join(open(f,encoding='utf-8').read() for f in ['sim.js','world.js','app.js'])
code=re.sub(r"if \(typeof module !== 'undefined'\) module\.exports = \{[^}]+\};\n?", "", code)
shell=open('shell.html',encoding='utf-8').read()
head=shell.split('<script type="module">\n')[1].split('/*__CODE__*/')[0]
qr_import = "import qrcode from 'qrcode-generator';\nwindow.__makeQR = qrcode;\n"
entry=qr_import + head + 'const BYURKarakter = (() => {\n' + alias + k + '\n})();\n' + code
open('.entry.mjs','w',encoding='utf-8').write(entry)
run('.entry.mjs','--bundle','--minify','--format=esm','--charset=utf8','--outfile=.game.js','--log-level=warning')
js=open('.game.js','r',encoding='utf-8').read().replace('</script','<\\/script')

# 3. huruf ditanam di dalam file
css=''
for fam,pkg,weights in [('Lilita One','lilita-one',[400]),('Nunito','nunito',[600,800])]:
    for w in weights:
        b=base64.b64encode(open(f'node_modules/@fontsource/{pkg}/files/{pkg}-latin-{w}-normal.woff2','rb').read()).decode()
        css+=f"@font-face{{font-family:'{fam}';font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b}) format('woff2')}}\n"

s=shell[:shell.index('<script type="importmap">')]
s=re.sub(r'<link href="https://fonts.googleapis[^>]*>\n','',s)
s=s.replace('<style>','<style>\n'+css,1)

# 4. audio asli (BGM, SFX, & 3-2-1-BYUR MP3 baru) ditanam offline sebagai data URI
audio_map = {}
if os.path.isdir('audio'):
    for fn in sorted(os.listdir('audio')):
        if fn.endswith('.mp3'):
            key = os.path.splitext(fn)[0]
            with open(os.path.join('audio', fn), 'rb') as af:
                audio_map[key] = 'data:audio/mpeg;base64,' + base64.b64encode(af.read()).decode()
s += '<script>window.BYUR_AUDIO=' + json.dumps(audio_map) + ';</script>\n'
s+=open('fx.html',encoding='utf-8').read()
s+='<script type="module">\n'+js+'</script>\n</body>\n</html>\n'
open('../index.html','w',encoding='utf-8').write(s)
for f in ['.k.mjs','.entry.mjs','.game.js']: os.remove(f)
print('index.html', len(s)//1024, 'KB')

# 5. potret chibi 3D untuk pad.html
run('potret.js','--bundle','--minify','--format=iife','--charset=utf8','--outfile=.p.js','--log-level=warning')
pj=open('.p.js',encoding='utf-8').read().replace('</script','<\\/script')
pad=open('../pad.html',encoding='utf-8').read()
pad=re.sub(r'<script id="potret">.*?</script>',lambda m:'<script id="potret">'+pj+'</script>',pad,count=1,flags=re.S)
open('../pad.html','w',encoding='utf-8').write(pad)
os.remove('.p.js')
