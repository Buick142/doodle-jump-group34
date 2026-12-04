class Platform {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    show() {
        fill(50, 180, 90);
        rect(this.x, this.y, 80, 12);
    }
}
