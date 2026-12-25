class Enemy extends Sprite {
    constructor(x, y) {
        super(Sprite.image('assets/img/enemyFinal.png'), 'enemy', x, y, 40, 40);
    }

    shoot() {
        return new Bullet(this.x + this.width / 2, this.y + this.height, 2);
    }
}
