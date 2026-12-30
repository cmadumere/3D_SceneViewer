"""Rebuild demo road segments and count stations so they sit on the demo parcels' frontages (consistent with the lite dataset),
and scale demo tract population. Everything else in demo_layers.json is kept."""
import json, math
src=json.load(open("../app/data.json")); d=json.load(open("demo_layers.json"))
def m2deg(dx,dy,lat): return dx/(111320*math.cos(math.radians(lat))), dy/111320
def deg2m(lon,lat,lon0,lat0): return (lon-lon0)*111320*math.cos(math.radians(lat0)), (lat-lat0)*111320
by_pin={p["pin"]:p for p in src["parcels"]}
roads=[f for f in d["roads"]["features"]]  # backbone centrelines kept
stations=[]; sid=1
def station(lon,lat,name,aadt,year,state):
    global sid; stations.append({"type":"Feature","properties":{"station":"DEMO-%03d"%sid,"route":name,"aadt":aadt,"year":year,"state":state},"geometry":{"type":"Point","coordinates":[round(lon,6),round(lat,6)]}}); sid+=1
for f in d["parcels"]["features"]:
    pr=f["properties"]; lp=by_pin.get(pr["pin"]); 
    if not lp: continue
    ring=f["geometry"]["coordinates"][0]; pts=ring[:-1] if ring[0]==ring[-1] else ring
    lon0,lat0=pts[0]; P=[deg2m(x,y,lon0,lat0) for x,y in pts]; cx=sum(x for x,_ in P)/len(P); cy=sum(y for _,y in P)/len(P)
    edges=[(P[i],P[(i+1)%len(P)]) for i in range(len(P))]; edges.sort(key=lambda e:-math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1]))
    # frontage = longest edge; corner second road = an adjacent (roughly perpendicular) edge
    front=edges[0]; dxf,dyf=front[1][0]-front[0][0],front[1][1]-front[0][1]
    perp=[e for e in edges[1:] if abs((e[1][0]-e[0][0])*dxf+(e[1][1]-e[0][1])*dyf)/(math.hypot(dxf,dyf)*math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1])+1e-9)<0.5]
    chosen=[front]+([perp[0]] if lp.get("corner") and perp and len(lp["roads"])>1 else [])
    for k,(a,b) in enumerate(chosen):
        rd=lp["roads"][k]; dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy); ux,uy=dx/L,dy/L; mx,my=(a[0]+b[0])/2,(a[1]+b[1])/2
        nx,ny=-uy,ux
        if (mx+nx*10-cx)*nx+(my+ny*10-cy)*ny<0: nx,ny=-nx,-ny   # outward normal
        off=18  # 60 ft from the lot line to the centreline
        ext=1200
        p1=(mx+nx*off-ux*ext, my+ny*off-uy*ext); p2=(mx+nx*off+ux*ext, my+ny*off+uy*ext)
        coords=[]
        for x,y in (p1,p2):
            dlon,dlat=m2deg(x,y,lat0); coords.append([round(lon0+dlon,6),round(lat0+dlat,6)])
        roads.append({"type":"Feature","properties":{"name":rd["name"],"state":rd.get("state",False),"aadt":rd["aadt"],"year":rd.get("year",2024)},"geometry":{"type":"LineString","coordinates":coords}})
        sx,sy=mx+nx*off+ux*160, my+ny*off+uy*160; dlon,dlat=m2deg(sx,sy,lat0); station(lon0+dlon,lat0+dlat,rd["name"],rd["aadt"],rd.get("year",2024),rd.get("state",False))
# backbone stations at line midpoints from the lite roads list (lat,lon order in source)
for r in src["roads"]:
    pts=r["pts"]; i=len(pts)//2; lat,lon=pts[i]; station(lon,lat,r["name"],r["aadt"],r.get("year",2024),r.get("state",False))
d["roads"]={"type":"FeatureCollection","features":roads}; d["aadt"]={"type":"FeatureCollection","features":stations}
for f in d["tracts"]["features"]: f["properties"]["pop"]=int(round(f["properties"]["pop"]*1.15)); f["properties"]["workers"]=int(round(f["properties"].get("workers",0)*1.15))
json.dump(d,open("demo_layers.json","w"),separators=(",",":"))
print("roads",len(roads),"stations",len(stations),"bytes",len(open("demo_layers.json").read()))
