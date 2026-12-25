const FRAME = 1000 / 60;
const KEYS = { ArrowLeft: 'left', ArrowRight: 'right', ' ': 'shoot' };

class Game {
    constructor() {
        this.board = document.getElementById('board');
        this.message = document.getElementById('message');
        this.startButton = document.getElementById('start-button');
        this.scoreDisplay = document.getElementById('score');
        this.livesDisplay = document.getElementById('lives');
        this.sounds = {
            music: document.getElementById('music'),
            shoot: document.getElementById('shoot-sound'),
            hit: document.getElementById('hit-sound'),
        };
        this.running = false;
        this.loop = this.loop.bind(this);

        this.startButton.addEventListener('click', () => this.start());
        this.listenToKeyboard();
        this.listenToTouch();
    }

    start() {
        this.sprites?.forEach((sprite) => sprite.remove());
        this.player = this.add(new Player());
        this.enemies = [];
        this.bullets = [];
        this.score = 0;
        this.direction = 1;
        this.frame = 0;
        this.elapsed = 0;
        this.previousTime = undefined;
        this.spawnEnemies();
        this.updateDisplay();

        this.running = true;
        this.message.hidden = true;
        this.startButton.disabled = true;
        this.sounds.music.currentTime = 0;
        this.play('music');
        requestAnimationFrame(this.loop);
    }

    end() {
        this.running = false;
        this.sounds.music.pause();
        this.message.textContent = `Game over\nScore: ${this.score}`;
        this.message.hidden = false;
        this.startButton.textContent = 'Play again';
        this.startButton.disabled = false;
    }

    // Moves the game 60 times per second, whatever the refresh rate of the screen.
    loop(time) {
        // After a pause (another tab, for example) the game continues where it was.
        this.elapsed += Math.min(time - (this.previousTime ?? time), 100);
        this.previousTime = time;

        while (this.running && this.elapsed >= FRAME) {
            this.update();
            this.elapsed -= FRAME;
        }

        this.sprites.forEach((sprite) => sprite.render());
        if (this.running) requestAnimationFrame(this.loop);
    }

    update() {
        this.frame += 1;
        this.player.move();
        this.moveEnemies();
        this.bullets.forEach((bullet) => bullet.move());

        if (this.player.canShoot()) {
            this.bullets.push(this.add(this.player.shoot()));
            this.play('shoot');
        }
        if (this.frame % 60 === 0) this.enemiesShoot();

        this.checkBullets();
        if (this.enemies.length === 0) this.spawnEnemies();
    }

    get sprites() {
        return this.player && [this.player, ...this.enemies, ...this.bullets];
    }

    add(sprite) {
        sprite.render();
        this.board.append(sprite.element);
        return sprite;
    }

    spawnEnemies() {
        for (let row = 0; row < 3; row++) {
            for (let column = 0; column < 5; column++) {
                this.enemies.push(this.add(new Enemy(column * 100 + 50, row * 50 + 20)));
            }
        }
    }

    moveEnemies() {
        const atTheEdge = this.enemies.some((enemy) => {
            const next = enemy.x + this.direction;
            return next < 0 || next + enemy.width > BOARD_WIDTH;
        });
        if (atTheEdge) this.direction *= -1;
        this.enemies.forEach((enemy) => (enemy.x += this.direction));
    }

    enemiesShoot() {
        this.enemies
            .filter(() => Math.random() < 0.1)
            .forEach((enemy) => this.bullets.push(this.add(enemy.shoot())));
    }

    checkBullets() {
        this.bullets = this.bullets.filter((bullet) => {
            const used = bullet.isOutside() || (bullet.speed < 0 ? this.hitEnemy(bullet) : this.hitPlayer(bullet));
            if (used) bullet.remove();
            return !used;
        });
    }

    hitEnemy(bullet) {
        const enemy = this.enemies.find((enemy) => bullet.collidesWith(enemy));
        if (!enemy) return false;

        enemy.remove();
        this.enemies = this.enemies.filter((other) => other !== enemy);
        this.score += 10;
        this.updateDisplay();
        this.play('hit');
        return true;
    }

    hitPlayer(bullet) {
        if (!this.running || !bullet.collidesWith(this.player)) return false;

        this.player.lives -= 1;
        this.updateDisplay();
        if (this.player.lives === 0) this.end();
        return true;
    }

    updateDisplay() {
        this.scoreDisplay.textContent = `Score: ${this.score}`;
        this.livesDisplay.textContent = `Lives: ${this.player.lives}`;
    }

    play(name) {
        const sound = this.sounds[name];
        if (name !== 'music') sound.currentTime = 0;
        sound.play().catch(() => {}); // The game works without sound
    }

    setAction(action, active) {
        if (this.player) this.player.actions[action] = active;
    }

    listenToKeyboard() {
        const handle = (active) => (event) => {
            const action = KEYS[event.key];
            if (!action || !this.running) return;
            event.preventDefault();
            this.setAction(action, active);
        };
        window.addEventListener('keydown', handle(true));
        window.addEventListener('keyup', handle(false));
        window.addEventListener('blur', () => {
            Object.values(KEYS).forEach((action) => this.setAction(action, false));
        });
    }

    listenToTouch() {
        document.querySelectorAll('[data-action]').forEach((button) => {
            const { action } = button.dataset;
            button.addEventListener('pointerdown', () => this.setAction(action, true));
            ['pointerup', 'pointercancel', 'pointerleave'].forEach((type) => {
                button.addEventListener(type, () => this.setAction(action, false));
            });
            button.addEventListener('contextmenu', (event) => event.preventDefault());
        });
    }
}

new Game();
