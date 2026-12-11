import {cpSync,copyFileSync,existsSync,mkdirSync,rmSync} from "node:fs";
import {resolve} from "node:path";
const root=process.cwd(),cesium=resolve(root,"node_modules/cesium/Build/Cesium"),out=resolve(root,"dist");
if(!existsSync(resolve(cesium,"Cesium.js")))throw Error("Cesium assets are missing. Run npm install.");
rmSync(out,{recursive:true,force:true});
mkdirSync(out,{recursive:true});
copyFileSync(resolve(root,"index.html"),resolve(out,"index.html"));
cpSync(cesium,resolve(out,"cesium"),{recursive:true});
console.log("Carwasherator: dist/index.html plus same-origin Cesium runtime and workers.");
