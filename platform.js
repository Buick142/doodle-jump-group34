class Platform {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.w = 80;
        this.h = 12;
        this.speed = 1;
    }

    show() {
        noStroke();
        fill(116,114,116);
        rect(this.x, this.y, this.w, this.h);
    }
}
