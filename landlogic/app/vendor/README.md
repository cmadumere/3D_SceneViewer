`geo-tools.js` bundles pmtiles 4.5 (BSD-3), @mapbox/vector-tile 3.0 (BSD-3), pbf 5.2 (BSD-3) and @turf/turf (MIT) into one file, so the app opens without a build step.

`claude-sdk.js` is Anthropic's official library, `@anthropic-ai/sdk` 1.25.0 (MIT), bundled the same way: `esbuild entry.js --bundle --format=iife --global-name=ClaudeSDK --minify --platform=browser --target=es2022`, where `entry.js` re-exports the default client as `Client` and the error classes.
