class Platform {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.w = 80;
        this.h = 12;
    }

    show() {
        fill(50, 180, 90);
        rect(this.x, this.y, this.w, this.h);
    }
}
