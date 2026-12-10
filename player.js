class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.w = 40;
        this.h = 40;
        this.velocityY = 0;
        this.gravity = 0.5;
        this.jumpForce = -10;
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

        // Gravity
        this.y += this.velocityY;
        this.velocityY += this.gravity;

        // Screen boundaries
        this.x = constrain(this.x, 0, width - this.w);

        // Collision with platforms
        for(let platform of platforms) {
        if( 
            this.velocityY > 0 &&
            this.x + this.w > platform.x &&
            this.x < platform.x + platform.w &&
            this.y + this.h <= platform.y + 10 &&
            this.y + this.h + this.velocityY >= platform.y
        ) {
            this.y = platform.y - this.h;
            this.velocityY = this.jumpForce;
        }
    }
    }

    show() {
        push();
        imageMode(CORNER);
        image(playerImg, this.x, this.y, 40, 40);
        pop();
    }

    jump() {
        if (this.velocityY === 0) {
            this.velocityY = this.jumpForce;
        }
    }
}