class Platform {
    constructor(x, y, type = "normal") {
        this.x = x;
        this.y = y;
        this.w = 80;
        this.h = 12;
        this.type = type;
        this.speed = random([-2, -1, 1, 2]);
        this.axis = random(["x", "y"]);
        this.startY = y;
        this.broken = false;
    }

    move() {
        // Normal and breaking platforms stay still.
        if (this.type !== "moving" || this.broken) {
            return;
        }

        if (this.axis === "x") {
            this.x += this.speed;

            // Reverse direction at the left and right edges.
            if (this.x <= 0 || this.x + this.w >= width) {
                this.x = constrain(this.x, 0, width - this.w);
                this.speed = -this.speed;
            }
        } else {
            this.y += this.speed;

            // Move vertically around the original height, using game coordinates.
            if (this.y <= this.startY - 10 || this.y >= this.startY + 10) {
                this.y = constrain(this.y, this.startY - 10, this.startY + 10);
                this.speed = -this.speed;
            }
        }
    }

    show() {
        if (this.broken) {
            return;
        }

        noStroke();
        fill(116, 114, 116); // Normal platforms are gray.

        if (this.type === "moving") {
            fill(80, 120, 180); // Moving platforms are blue.
        }

        if (this.type === "breaking") {
            fill(180, 100, 80); // Breaking platforms are red.
        }

        rect(this.x, this.y, this.w, this.h);
    }
}
