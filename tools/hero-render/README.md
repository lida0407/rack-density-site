# RACKDENSITY offline hero renderer

The C++20 program builds seven scenes from dimensions in `scenes.h` and traces them on the CPU. The only website assets are the 21 finished transparent WebPs in `public/hero/`. Astro never builds or runs the renderer.

## Rebuild

Run from the repository root with Clang and the WebP command-line encoder on PATH. The renderer uses only the C++ standard library. On this Mac the encoder is `/opt/homebrew/bin/cwebp`.

```sh
cd tools/hero-render
./build.sh
./export.sh dc dc-row dc-services
./export.sh homelab homelab-patch homelab-tower
./export.sh calculator
```

`./build.sh` uses `clang++ -O3 -std=c++20 -pthread`. Running `./export.sh` without arguments rebuilds all 21 images sequentially after compilation. The export script renders a 1500 × 1200 RGBA8 PNG at 225 samples per pixel for each scene. It feeds that same master to `cwebp -q 85 -alpha_q 90` at three sizes. Downsampling the master keeps the thumbnails aligned with the large views. The executable, build directory, logs and intermediate PNGs are ignored locally.

## Art direction

```sh
# Fast 750 × 600 preview at 16 samples per pixel
./render dc preview.png 750 4
# Change the separation, camera, exposure and surface roughness
./render homelab preview.png 750 5 0.8 33 21 1.1 0.9
# Reproduce the full calculator master
./render calculator calculator.png 1500 15
```

Arguments after the output filename are optional, in the order below. Use a width divisible by five for the exact 5:4 aspect ratio.

| Argument | Meaning | Default |
| --- | --- | --- |
| width | PNG width in pixels | 1500 |
| sampleGrid | Jittered strata per axis, squared for samples per pixel | 7, export uses 15 |
| explode | Multiplier on offsets for the cover, parts, rails or server slides | 1 |
| yawDegrees | Camera azimuth from the front towards the right side | Scene preset |
| pitchDegrees | Elevation above the horizontal | Scene preset |
| exposure | Linear multiplier before the filmic curve | 1 |
| roughness | Multiplier on material roughness | 1 |

The offsets are composed for the hero view. Inspect framing and intersections when moving far from the presets. To keep a change across exports, edit the corresponding scene or the arguments in `export.sh`.

- `scenes.h` defines the component builders and stock finishes. Each scene sets the camera target, span, distance, yaw, pitch, rim color and shadow footprint. Dimensions use local scene units. Positive Y points up and positive Z faces the front of the equipment.
- `geometry.h` builds a median-split BVH over analytic boxes, cylinders and spheres. Edge normals simulate machined bevels. Curves use joined segments along cubic Béziers.
- `studio.h` contains the rectangular softbox positions, half-edge vectors and linear RGB radiances. Adjust the environment in `sky`, or override light values in a scene. The integrator samples direct area lighting and up to four path vertices with GGX reflection, Lambert diffuse scattering, Fresnel transmission for acrylic and emissive LEDs. Brushing, powder grain, vents, traces and plated vias use local coordinates.
- `render.cpp` uses one worker per reported hardware thread and a deterministic seed per pixel. A small bilateral filter smooths opaque interiors. The contact shadow is an adjustable analytic matte under the floating assembly. Camera misses elsewhere remain transparent, while secondary rays still see the studio. `png.h` writes straight-alpha RGBA8 PNG with stored DEFLATE blocks.

## Export measurements

Measured with 10 worker threads and Apple Clang 21. Times include geometry acceleration, tracing, filtering and PNG output. Encoding is separate. CPU load and temperature affect elapsed time.

| Scene | Solids | Seconds | 750 × 600 bytes | 1500 × 1200 bytes | 160 × 128 bytes |
| --- | ---: | ---: | ---: | ---: | ---: |
| dc | 2,519 | 42.6 | 74,634 | 217,274 | 8,248 |
| homelab | 925 | 52.7 | 61,602 | 162,962 | 7,362 |
| calculator | 1,616 | 41.6 | 59,796 | 176,098 | 5,548 |
| dc-row | 888 | 14.4 | 69,664 | 203,314 | 6,184 |
| dc-services | 582 | 19.7 | 53,644 | 155,668 | 5,988 |
| homelab-patch | 1,064 | 16.3 | 55,064 | 159,274 | 5,646 |
| homelab-tower | 778 | 13.8 | 36,700 | 102,788 | 4,482 |

Each showcase preloads its first image at the selected pixel density. The other two scenes use their thumbnails until selected. At 2×, the initial image and all three thumbnails total 238,432 bytes on the homepage, 237,694 on DC Sim and 180,452 on Homelab Twin. After changing assets, check the byte counts printed by the export script and run `npm run build` from the repository root.
