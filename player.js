class Player extends Sprite {
    constructor() {
        super(Sprite.image('assets/img/player.png'), 'player', 280, 350, 40, 40);
        this.lives = 3;
        this.speed = 3;
        this.cooldown = 0; // Frames left until the next shot
        this.actions = { left: false, right: false, shoot: false };
    }

    move() {
        const direction = this.actions.right - this.actions.left;
        const limit = BOARD_WIDTH - this.width;
        this.x = Math.min(Math.max(this.x + direction * this.speed, 0), limit);
        if (this.cooldown > 0) this.cooldown -= 1;
    }

    canShoot() {
        return this.actions.shoot && this.cooldown === 0;
    }

    shoot() {
        this.cooldown = 20;
        return new Bullet(this.x + this.width / 2 - 2.5, this.y - 10, -5);
    }
}
