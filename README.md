# Space Invaders

A browser version of the arcade classic, written in plain JavaScript with no libraries.

![The game: three rows of invaders above the player's ship](screenshot.png)

## Play it

**[Play in your browser](https://mikebdiazb.github.io/space-invaders/)**

| Key | Action |
|---|---|
| ← → | Move |
| Space | Shoot |

On a phone, use the buttons under the board.

You have three lives. Each invader is worth 10 points, and a new wave arrives when you clear the board.

## How it's built

- One class per piece: `Game`, `Player`, `Enemy` and `Bullet`. The last three share a base class, `Sprite`, which handles position, drawing and collisions
- HTML elements moved by a single loop, without a canvas. It runs at the same speed on any screen, whatever its refresh rate
- The board uses its own 600 x 400 grid and draws in percentages, so it fits a phone

To run it on your computer, download the repository and open `index.html`.

Made by [Mike Díaz](https://github.com/MikeBDiazB) in 2024.
