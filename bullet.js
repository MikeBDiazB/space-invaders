class Bullet extends Sprite {
    constructor(x, y, speed) {
        super(document.createElement('div'), 'bullet', x, y, 5, 10);
        this.speed = speed; // Negative goes up, positive goes down
    }

    move() {
        this.y += this.speed;
    }

    isOutside() {
        return this.y + this.height < 0 || this.y > BOARD_HEIGHT;
    }
}
