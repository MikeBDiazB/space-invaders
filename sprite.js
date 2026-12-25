const BOARD_WIDTH = 600;
const BOARD_HEIGHT = 400;

// Anything that sits on the board. Positions use the 600 x 400 grid and are drawn as
// percentages, so the game keeps its proportions on a small screen.
class Sprite {
    constructor(element, className, x, y, width, height) {
        this.element = element;
        this.element.className = className;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.element.style.width = `${(width / BOARD_WIDTH) * 100}%`;
        this.element.style.height = `${(height / BOARD_HEIGHT) * 100}%`;
    }

    render() {
        this.element.style.left = `${(this.x / BOARD_WIDTH) * 100}%`;
        this.element.style.top = `${(this.y / BOARD_HEIGHT) * 100}%`;
    }

    collidesWith(other) {
        return (
            this.x < other.x + other.width &&
            this.x + this.width > other.x &&
            this.y < other.y + other.height &&
            this.y + this.height > other.y
        );
    }

    remove() {
        this.element.remove();
    }

    static image(src) {
        const image = document.createElement('img');
        image.src = src;
        image.alt = '';
        return image;
    }
}
