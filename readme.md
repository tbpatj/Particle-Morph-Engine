# Description

A particle library that enables users to create images objects shapes and text out of particles and render them quickly and effiecently using webGL, enabling the usage of hundreds of thousands of particles, perhaps even millions in the web browser. The particles are interactable with the mouse, and can be dragged or interacted with a click.

Make sure you are not running other heavy graphics applications such as figma, photoshop, video-games or other applications that use the graphics card for acceleration, it will significantly impact the speed. I have gotten this to render up to 500,000 particles with small frame dropping from 60fps on a 2018 macbook. Also sometimes it appears that there still might be some memory leakage or something, even though I clean up the webgl instance sometimes the performance gets slower. Not sure if thats also due to other applictions and their memory leaks. Sometimes you need to restart your computer to get the best performace.

[demo](https://tbpatj.github.io/Particle-Morph-Engine/demo/)

https://github.com/tbpatj/Particle-Morph-Engine/assets/15040109/31836618-25e6-49c5-85f1-a4956be87166

# Additional

node and browser versions need to be >= 17. project uses calls such as

- structuredClone

# How to Setup:

## Option 1: script tag (CDN)

Load in the library using the script tag, using either a built .js file or load it from a external source. This creates a global `particles` object.

```html
<script src="https://cdn.jsdelivr.net/gh/tbpatj/Particle-Morph-Engine@latest/build/index.js"></script>
```

## Option 2: install from GitHub (npm / pnpm / yarn)

The built files are committed to the repo, so you can install straight from GitHub with no build step:

```bash
npm install github:tbpatj/Particle-Morph-Engine
```

```bash
pnpm add github:tbpatj/Particle-Morph-Engine
```

```bash
yarn add github:tbpatj/Particle-Morph-Engine
```

Pin a branch, tag or commit by adding `#<ref>`, for example `github:tbpatj/Particle-Morph-Engine#v1.1.0`.

Then import it. It ships ESM, CommonJS and TypeScript types:

```ts
import particles from "particle-morph";
// or: import { particles } from "particle-morph";
// or, to just set up the global: import "particle-morph";

particles.init("particle-container");
```

Importing also sets the global `particles` (typed as `globalThis.particles`), so the examples below work either way. Importing on the server (e.g. SSR) is safe, but call `init` only in the browser.

Types are exported too:

```ts
import type { GroupInput, OptionalWrapperOptions, GroupAction } from "particle-morph";
```

Make sure to create a div element with an id to contain the particles. Give it an explicit size: the canvas fills the container's content box and does not size the container itself, so a container with no height shows nothing.

```html
<div id="particle-container" style="width: 100vw; height: 100vh;"></div>
```

Call the library init function passing in the particle container id as a string. It runs synchronously and returns `true` on success. It does not throw: when it is called outside the browser, the container is not found, WebGL2 is not supported or the GL setup fails, it logs a `console.warn`, cleans up anything it created and returns `false`. The second parameter you pass can override default values for the particle engine, such as how many particles are in the background

```js
if (particles.init("particle-container")) {
  particles.start();
}
```

You can also check `particles.ready` after init.

If you properly ran this code you should see the default floating particles displaying on the screen,
The amount of these particles can be changed before running the .init function by changing particles.options.backgroundParticleCount, which also has to be equal to or less than particles.options.particleCount

# Lifecycle

| Method | What it does |
| --- | --- |
| `isSupported(): boolean` | Whether the browser can run the engine (WebGL2). Creates and immediately releases a throwaway context. Returns `false` during SSR. |
| `init(containerId: string, options?: OptionalWrapperOptions): boolean` | Creates the two canvases inside the container, sets up WebGL, listeners and a `ResizeObserver` on the container. Returns `false` (with a `console.warn`) on failure. If the engine is already initialized, `init` calls `destroy()` first and then initializes again (even for the same container), so canvases and listeners are never duplicated. |
| `start(): void` | Starts or resumes the render loop. Calling it while the loop runs does nothing (there is never more than one loop). Calling it before `init` makes `init` start the loop. |
| `stop(): void` | Pauses the render loop. GL state and groups are kept, `start()` resumes. |
| `destroy(): void` | Stops the loop, removes every event listener and the resize observer, frees all WebGL objects (programs, shaders, buffers, VAOs, transform feedbacks) and loses the context, removes the canvases, resets groups, mouse and options to their defaults. Safe to call more than once or before `init`. Call `init` again afterwards to start over, on any container. |
| `setDpi(dpi: number): void` | Changes the pixel ratio the particles render at. No-op before `init` (`init` picks a default from the device). |

Notes:

- The canvas follows the container's size (via `ResizeObserver`, falling back to the window `resize` event in old browsers), not just the window's.
- Rendering pauses while the tab is hidden and resumes when it is visible again.
- When the page is unloaded for good (`pagehide` that is not going into the back/forward cache), the engine destroys itself.
- `destroy()` resets `particles.options` to the defaults, so a second `init` starts from the defaults plus whatever options you pass it.

## SvelteKit / Svelte 5 (or any SPA)

The module is safe to import on the server, but `init` must run in the browser. Initialize when the component mounts and call `destroy` when it unmounts, so client side navigation never leaks canvases, listeners or WebGL contexts:

```svelte
<script lang="ts">
  import { onMount } from "svelte";
  import particles from "particle-morph";

  onMount(() => {
    if (!particles.isSupported()) return; // show a fallback instead
    if (!particles.init("particle-container", { particleCount: 20000 })) return;
    particles.start();
    particles.addInputGroup({ group: 0, inputs: [{ text: "Hello" }] });
    return () => particles.destroy();
  });
</script>

<div id="particle-container" style="width: 100%; height: 100vh;"></div>
```

With runes you can use `$effect` the same way (it only runs in the browser):

```ts
$effect(() => {
  if (particles.init("particle-container")) particles.start();
  return () => particles.destroy();
});
```

To keep the library out of the server bundle entirely, import it lazily in the browser:

```ts
onMount(() => {
  let p: typeof import("particle-morph").default | undefined;
  let unmounted = false;
  import("particle-morph").then(({ default: particles }) => {
    if (unmounted) return;
    p = particles;
    if (particles.init("particle-container")) particles.start();
  });
  return () => {
    unmounted = true;
    p?.destroy();
  };
});
```

The engine is a singleton: only one container can be active at a time. Calling `init` for a new page's container while the old one is still mounted destroys the old one first.

# How to create particle groups

The basis of the project is that you can create particle groups which can then be interacted with, manipulated, disabling, re-enabling, and what ever you can think up beyond that. Below I will show how you can create a particle group.

## Basic Example

below is a basic example of setting up a new particle group.

```
particles.addInputGroup({
    group: 0,
    xPos: "50%",
    yPos: "50%",
    inputs: [
        { text: "test", color: "#000000", align: "center" },
    ],
})
```

## Advanced Example

In this example I load in both an image and text. I also show all the different methods and parameters you can modify when creating a particle group

```
//load up an image it needs to be loaded in a special way as by default ctx doesn't like us rendering images from external sites. So be aware that not all images may work
const myImage = await particles.loadImageURL(
  "https://www.google.com/images/branding/googlelogo/1x/googlelogo_color_272x92dp.png"
);

particles.addInputGroup({
  group: 0,
  xPos: "50%",
  yPos: "50%",
  inputs: [
    //you can create multiple objects to render to a single group, here we render text and an image
    {
      text: "test",
      color: "#000000",
      //you could use an image as the fill color for text
      // color: {
      //   image: myImage,
      //   repetition: "repeat",
      // },
      //fillOffset: {x: 0, y: 0},
      align: "right",
      xPos: "50% + 30px",
      fontSize: "80px",
      fontWeight: "bold",
      //any ctx filter is allowed here
      filter: "hue-rotate(100deg)"
    },
    //image rendering
    {
      image: myImage,
      xPos: "25% + 20px",
      yPos: "50%",
      scaleX: 1, // 1 being 100% of the image size
      //any ctx filter is allowed here
      filter: "hue-rotate(100deg)"
    },
  ],
  //typically you will want to allocate more particles for images and bigger amounts, or find a balance of the radius size and what works
  allocatedParticles: 8000,
  rot: 10,
  //change the radius of the particles when they are making up the group
  radius: 3,
  scaleX: "100%",
  scaleY: "100%",
  //how pixel perfectly the canvas reader will read pixels, if you decrease this value say 90 then it will skip some pixels and read only 90 percent of the generated canvas image
  resPerc: 100,
  //change the distance of randomness from a actual pixel point, usually you will want this at it's default or something higher than 0
  prtclDstRng: 0,
  //does not process white pixels as valid particles, usefull for images
  removeWhite: true,
  //by default the pixels will be attained in a certain order always, use this to change that order, though be aware this causes a lot of lag
  shufflePoints: true,
  //you can choose whether the particles by default are enabled
  enabled: true,
  //when the user clicks on the hitbox of the particle group do an action.
  clickCallback: () => {
    //you could make it so if the group is disabled enable it
    if (!particles.pGroups[0].enabled) {
      particles.enableGroups([0]);
    } else {
      //if the group is enabled disable it
      particles.disableGroups([0]);
    }
  },
  //actions are great for moving groups real time, in this case we use it to set the particles at their assigned position straight away instead of floating in from where ever they were originally. Great for when you load the project in and want something there already.
  action: {
    type: "point",
    xPos: "50%",
    yPos: "50%",
    mode: "set",
  },
});

```

# Using particle group actions

particle group actions can be used to manipulate particle groups realtime. since it uses uniforms to update the groups you should be able to modify them very quickly. Though be aware some actions do take a lot more processing. So it's not recommended to run this every frame, as there could still be some bottlenecking of pushing information from the cpu to the gpu.

You can use these actions to move, shift, set the position of, scale, and rotate the particle groups.

```
p.groupAction(
    {
        type: "dest", // options: "both" | "point" | "dest" | "bothIndividual", change the destination that the particles are trying to go to or change the actual particle point position,
        xPos: "-10%",
        yPos: `2%`,
        mode: "shift" // options: "shift" | "set", shift - shifts it by the xpos and ypos amount, set sets it to that value of xPos and yPos
    },
    0 //the index of the particle group
);
```

the types of the group actions

```
export interface GroupAction {
  type: "dest" | "point" | "both";
  mode?: "shift" | "set";
  xPos?: string;
  yPos?: string;
  scaleX?: string;
  scaleY?: string;
  rot?: number;
  radius?: number;
}
export interface GroupIndividualAction {
  type: "bothIndividual";
  pMode?: "shift" | "set";
  pXPos?: string;
  pYPos?: string;
  pScaleX?: string;
  pScaleY?: string;
  pRot?: number;
  dMode?: "shift" | "set";
  dXPos?: string;
  dYPos?: string;
  dScaleX?: string;
  dScaleY?: string;
  dRot?: number;
  radius?: number;
}
```

# Overriding a particle group

you can override a particle group and update it to a new image or something else. Be careful when updating particle groups due to the way the particle engine works, you need to make sure you are allocating particles carefully. If you are not careful it can cause some problems. This is a feature that could be worked on in the future is creating better dynamic particle allocation.

```
const myImage = await particles.loadImageURL(url1);
const myImage2 = await particles.loadImageURL(url2);

//initialize the particle group to start with
particles.addInputGroup({
  group: 0,
  xPos: "50%",
  yPos: "50%",
  inputs: [

    {
      image: myImage,
    },
  ],
  allocatedParticles: 8000,
  radius: 3,
  removeWhite: true,
});
//create a timeoout to override the particle group in 4 seconds
setTimeout(() =>{
  particles.addInputGroup({
  group: 0,
  xPos: "50%",
  yPos: "50%",
  inputs: [

    {
      image: myImage2,
    },
  ],
  allocatedParticles: 8000,
  radius: 3,
  removeWhite: true,
});
},4000)
```

# Other Particle Functions

Other functions include deleting the groups and setting the lifetime of the groups
lifetime - is how much longer the particle has left to live, after the allocated life is gone it will disappear.

`deleteAllGroups(true)` sets every group's lifetime to 0 so the particles fade out, the groups are removed once their lifetime runs out. `deleteAllGroups()` / `deleteAllGroups(false)` removes every group immediately and releases its particles.

```
//removing groups
deleteAllGroups(false) // boolean passed is optional and tells whether to use the group lifetime or not
setGroupLifetime([0,1], 100, 10) // setGroupLifetime: (groupIds: number[], lifetime: number, offset?: number) => {}

//disable and enabling groups
enableGroups([0]); // (groupIds: number[]) => {}
disableGroups([0]); // (groupIds: number[]) => {}
```

# Particle Options

Not all options have been implemented in this version, I had to redo the entire engine in webgl to make it faster and some things were not translated as quickly as others

```
const options: WrapperOptions = {
  resolutionPercent: 50,
  particleCount: 50000,
  backgroundParticleCount: 500,
  mapParticlesToClosestPoint: false,
  prtclDstRng: 0.5,
  usePreciseMouseDetection: true,
  mouseInteractionType: "drag",
  mouseInteractionFieldDistance: 10000,
  mouseInteractionFieldIntensity: 10,
  mouseClickInteractionFieldDistance: 10000,
  mouseClickInteractionFieldIntensity: 0.003,
  mouseClickInteractionType: "orbit",
  edgeInteractionType: "teleport",
  edgeRestitution: 0.8,
  useParticleQueue: true,
  particleScrollType: "scrollY",
  lifetimeOffsetRng: 10,
  maxGroups: 10,
  // look of particles that are not part of a group, see "Particle color and softness" below
  particleColor: "#000000", // any CSS color, or a list like ["#ffd1dc", "#c9e4ff"]
  particleColorVariance: 0,
  particleOpacity: 0.9,
  particleSoftness: 0,
  // log internal debug messages
  debug: false,
  // performance auto-degrade (opt-in), see below
  autoDegrade: false,
  degradeFps: 35,
  disableFps: 30,
  // onFps: (fps) => {},      // called about once a second with the measured fps
  // onAutoDisable: () => {}, // called when autoDegrade stops the loop
};
```

## Particle color and softness

- `particleColor`: the base color of particles that are not part of a group. Any CSS color (`"#ff8a65"`, `"tomato"`, `"hsl(200 80% 70%)"`). Pass a list and each particle gets a random color along the gradient the list forms, e.g. `["#ffd1dc", "#c9e4ff", "#d7f8e0"]` for a soft pastel range.
- `particleColorVariance` (0-1): randomly lightens or darkens each particle by up to this amount, for a subtle range of shades of the same color. `0.1`-`0.2` is a good start.
- `particleOpacity` (0-1, default 0.9): opacity of the base color.
- `particleSoftness` (0-1, default 0): how much the edges fade. `0` is a crisp circle, `1` fades from the center all the way out. Applies to every particle, group particles included, and can be changed while running (`particles.options.particleSoftness = 0.6`). Soft particles look smaller, so you may want a slightly bigger group `radius`.

Each group can have its own softness by passing `softness` (0-1) to `addInputGroup`, e.g. a crisp logo next to soft, glowy text. Groups without it use `particleSoftness`. Change it while running with `particles.pGroups[groupId].softness = 0.5` (set it to `undefined` to go back to the global value).

```
particles.addInputGroup({ group: 0, softness: 0, inputs: [{ text: "Hard" }] });
particles.addInputGroup({ group: 1, softness: 1, inputs: [{ text: "Soft" }] });
```

Change the base color while running with `particles.setParticleColor(color)` (one color or a list). Particles that are not in a group fade to the new color; group particles fade to their base color when the group is removed with `deleteAllGroups()`.

```
particles.init("particle-container", {
  particleColor: ["#ffd1dc", "#c9e4ff"],
  particleColorVariance: 0.15,
  particleSoftness: 0.7,
});
particles.setParticleColor("#ffb347");
```

## Frame rate and auto-degrade

The loop always measures the frame rate: it is available as `particles.fps` and passed to `options.onFps(fps)` about once a second.

With `autoDegrade: true`, the samples taken between roughly 3 and 12 seconds after `start()` are checked (time while the tab is hidden does not count):

- fps below `degradeFps` (default 35): the dpi is lowered by 0.25 (not below 1), at most once a second.
- fps below `disableFps` (default 30): the dpi is dropped straight to 1; if it already is 1, the loop is stopped (like `stop()`, GL state is kept) and `options.onAutoDisable()` is called. Call `destroy()` from that callback if you want to free the GPU memory too.

# Developing

```bash
npm install
npm run typecheck
npm run build   # writes build/index.js (script tag), build/index.mjs, build/index.cjs and build/types
```

Commit the `build/` folder after building: installs from GitHub use those files directly.

# TODO

Since this was orignally a part of my portfolio and I had created a whole engine before this one this one was to optimize there are things that still need to be done:

- add in vector map, for more fluid dynamics of particles
- pull back in some of the old options
- optimize and update the allocation of particles
- add the ability to create basic shapes. Instead of just text and images, you could do shape: "circle" or something and it would create a circle and render that to the ctx.
