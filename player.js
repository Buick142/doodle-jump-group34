class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

show() {
    push();
    imageMode(CENTER);
    image(playerImg, this.x, this.y, 40, 40);
    pop();
}
}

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