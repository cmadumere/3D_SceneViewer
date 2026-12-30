import json,sys,os
S=os.path.dirname(os.path.abspath(__file__)); A=os.path.join(S,"app")
ver=os.environ.get("SDK_VER","5.2"); base=f"https://js.arcgis.com/{ver}/@arcgis/core/"; css=f"https://js.arcgis.com/{ver}/esri/themes/light/main.css"; loader=f"https://js.arcgis.com/{ver}/"
head=open(f"{A}/p1_head.html").read().replace("__SDK_CSS__",css).replace("__SDK_LOADER__",loader)
cfg=open(f"{A}/p0_config.js").read().replace("__SDK_VER__",ver).replace("__DEMO__",open(f"{S}/demo_layers.json").read())
geo=open(f"{A}/p2_geo.js").read().replace("__SDK_BASE__",base)
dom=open(f"{A}/p3_domain.js").read(); ui=open(f"{A}/p4_ui.js").read()
# optional extra fragments, concatenated in name order between the domain and the UI (p3b_*.js) or after the UI (p5_*.js)
import glob
mid="".join(open(f).read()+"\n" for f in sorted(glob.glob(f"{A}/p3b_*.js"))); tail="".join(open(f).read()+"\n" for f in sorted(glob.glob(f"{A}/p5_*.js")))
out=head+'<script type="module">\n'+cfg+"\n"+geo+"\n"+dom+"\n"+mid+ui+"\n"+tail+"</script>\n</body>\n</html>\n"
dst=sys.argv[1] if len(sys.argv)>1 else f"{A}/index.html"; open(dst,"w").write(out); print("built",dst,len(out),"bytes")
