# Space Invaders

A browser version of the arcade classic, written in plain JavaScript with no libraries.

![The game: three rows of invaders above the player's ship](screenshot.png)

## Play it

Download the repository, open `index.html` in a browser and press **Start**.

| Key | Action |
|---|---|
| ← → | Move |
| Tab | Shoot |

You have three lives. Each invader is worth 10 points, and a new wave arrives when you clear the board.

## How it's built

- One class per piece: `Game`, `Player`, `Enemy` and `Bullet`
- HTML elements moved by a 60-frames-per-second loop, without a canvas
- Collisions checked by comparing the position and size of each element

Made by [Mike Díaz](https://github.com/MikeBDiazB) in 2024.
