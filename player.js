class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.velocityY = 0;
        this.gravity = 0.5;
        this.jumpForce = -12;
        this.speed = 5;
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

    for(let platform of platforms) {
        if( 
            this.velocityY > 0 &&
            this.x + this.w > platform.x &&
            this.x > platform.x + platform.w &&
            this.y + this.h <= platform.y + 10 &&
            this.y + this.h + this.velocityY >= platform.y
        ) {
            this.y = platform.y - this.h;
            this.velocityY = 0;
        }
    }

    jump() {
        if (this.velocityY === 0) {
            this.velocityY = this.jumpForce;
        }
    }
}