# 🐓 Carwasherator

**A geospatial concept-planning studio for Barnyard Bubbles Car & Critter Wash.**

Explore layouts for a six-bay wash, equipment room and silo, vehicle stacking, vacuums, food truck court, small dog park and optional golf cart wash.

## Live website

After enabling GitHub Pages (**Settings → Pages → Build and deployment → Source: GitHub Actions**), visit:

https://albidrez.github.io/carwasherator/

The deployment workflow automatically builds on pushes to `main` and serves the CesiumJS runtime and worker assets **from the same GitHub Pages origin**. It does not require a Google Maps API key or Cesium ion account for the initial aerial globe.

## What it does

- **2D site planner:** Drag modules, adjust parcel dimensions and conceptual setback, and rotate/nudge the wash.
- **3D aerial globe:** CesiumJS + Esri World Imagery. Click **Find Windsor**, navigate to the target site, then **Pick location on globe** to place the conceptual plan.
- **Presets:** Historical Iron Mountain Lot 1 and Lot 6 acreages; custom one-acre scenario. Rectangular dimensions are *assumptions*, not surveyed boundaries.
- **Export:** GeoJSON after choosing a map anchor.

## Development

```bash
npm install
npm run build
```

The built static site is created in `dist/`. Use any local HTTP server (not `file://`) to serve it for testing. The build copies `node_modules/cesium/Build/Cesium` into `dist/cesium`, including Cesium web workers.

## Limitations and privacy

This is a developer's concept tool, not CAD, a legal parcel survey, a civil site plan, or evidence of permitted use. Stacking, setbacks, access points, drainage, code compliance and exact lot geometry require professional review.

Do **not** commit confidential real-estate documents, financial models, proprietary plans, API secrets, or private correspondence to this public repository. Its current contents are application code and public dependency references only.

Data imagery comes from Esri and respective contributors and remains subject to their terms of use. CesiumJS is open-source under Apache 2.0.
