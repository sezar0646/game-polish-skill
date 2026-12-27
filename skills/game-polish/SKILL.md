---
name: game-polish
description: Make 2D browser games look and feel finished. Use when building, restyling or improving a canvas or HTML game, or when the user says a game looks plain, flat, ugly or lifeless.
---

# Game polish

Work in this order. Each step builds on the one before it, so do not start with
particles.

## 1. Get the game right first

- The rules, controls, win and lose states work before any styling.
- Move everything by elapsed time (`speed * dt`), never by a fixed amount per
  frame. Clamp `dt` to 1/30 s so a background tab does not cause a jump.
- Scale the canvas for `devicePixelRatio`. Blurry edges ruin everything else.

## 2. Choose one look

Write one sentence before drawing: subject, mood, light source. For example:
"Quiet deep space at dusk, lit from the upper left."

Then pick six colors and give each one job:

| Role | Job |
| --- | --- |
| `bg0`, `bg1` | Background gradient. The darkest or palest values on screen. |
| `far` | Scenery. Close to the background, never competes with play. |
| `main` | The player. Used for nothing else. |
| `danger` | Everything that hurts. Used for nothing else. |
| `accent` | Rewards, score and highlights. |

Check it in grayscale: the player and the threats must still stand out. Never
rely on hue alone, so give threats a different shape as well as a different color.

## 3. Draw shapes with character

- Every object needs a silhouette you can name when it is filled with black.
- Two or three values per object: base, lit side, shaded side. Keep the light
  direction the same for all of them.
- Vary repeated objects in size, rotation and outline. Generate the variation
  once when the object is created, not every frame, or it will flicker.
- Use one corner style and one line width for the whole game.

## 4. Build depth

At least three layers: gradient, slow scenery, play. Move far layers slower than
near ones. Lower the contrast as things get further away.

## 5. Make every action answer back

| Event | Response | Duration |
| --- | --- | --- |
| Shoot, jump | Squash or recoil, 3–6 particles | 80–120 ms |
| Hit | White flash, small shake | 60–100 ms |
| Destroy | Burst of 12–24 particles, 40 ms pause, score popup | 300–600 ms |
| Player hurt | Strong shake, screen edge tint | 300–400 ms |
| Collect | Scale up and fade, counter bumps | 200–300 ms |

Match the size of the response to the importance of the event. If everything
shakes, nothing matters. Ease movement; linear motion looks mechanical.

## 6. Finish the frame

- Score and lives: one font, two sizes, aligned to the edges with equal margins.
- A start screen that shows the controls, and an end screen with the score and a
  one-key restart.
- Text contrast of at least 4.5:1 against whatever is behind it.

## 7. Check it by looking

Run the game and take screenshots of the start, normal play, the busiest moment
and the end. Do not report success without looking at them. Ask:

1. Can I find the player in under a second?
2. Can I tell threats from rewards without color?
3. Is anything clipped, overlapping or unreadable, including on a narrow screen?
4. Is the busiest moment still readable?
5. Does it hold 60 fps?

Fix what fails, then look again.

## Limits

- Honor `prefers-reduced-motion`: no shake, no flashes, fewer particles.
- Never flash the full screen more than three times a second.
- Cap particles at about 300. Avoid `shadowBlur` on many objects; draw a larger,
  transparent shape behind instead.
- Do not copy characters, logos or art from existing games.
- Do not change the rules or difficulty while polishing unless asked.

## Helper

`assets/polish.js` has no dependencies and covers canvas scaling, palettes,
particles, shake, hit pause and score popups. Copy it into the project when the
game uses plain canvas. With Phaser, PixiJS or another engine, use the engine's
own tools and apply the numbers above.

```js
const stage = Polish.stage(canvas, 960, 540);
const fx = Polish.effects();
const colors = Polish.palettes.dusk;

stage.loop((dt, ctx) => {
  const step = fx.update(dt);      // 0 during a hit pause
  update(step);
  ctx.save();
  fx.applyShake(ctx);
  draw(ctx);
  fx.draw(ctx);
  ctx.restore();
});

fx.burst(x, y, { color: colors.danger, count: 18 });
fx.popup(x, y, "+10", colors.accent);
fx.shake(0.4);                     // 0 to 1
fx.pause(0.04);                    // seconds
```
