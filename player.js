class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    move() {
        const speed = 5;

        if (keyIsDown(65)) {
            this.x -= speed;
        }

        if (keyIsDown(68)) {
            this.x += speed;
        }
    }

    show() {
        push();
        imageMode(CENTER);
        image(playerImg, this.x, this.y, 40, 40);
        pop();
    }
}