#!/bin/sh
# Rebuild the offline test bundle of @arcgis/core from the module list in p2_geo.js
cd "$(dirname "$0")" && node -e "
const names=require('fs').readFileSync('app/p2_geo.js','utf8').match(/const MOD_NAMES = \[(.*?)\];/s)[1].match(/\"[^\"]+\"/g).map(s=>s.slice(1,-1));
let src='';names.forEach((n,i)=>{src+='import * as m'+i+' from \"@arcgis/core/'+n+'.js\";\n'});
src+='const mods={};\n'+names.map((n,i)=>'mods[\"'+n.split('/').pop()+'\"]=(m'+i+'.default)||m'+i+';').join('\n')+'\n';
src+='mods.config.assetsPath=\"http://localhost:8787/node_modules/@arcgis/core/assets\";\nwindow.__ARCGIS_MODS__=mods;\n';
require('fs').writeFileSync('test_entry.js',src);" && rm -rf dist && npx esbuild test_entry.js --bundle --format=esm --splitting --outdir=dist --target=chrome120 --log-level=error && echo "bundle ok: $(ls dist | wc -l) files"
