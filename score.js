class Score {
    constructor(startY) {
        this.startY = startY;
        this.points = 0;
    }

    update(playerY) {
        // Every 10 pixels above the starting position earns 1 point.
        let newScore = Math.floor((this.startY - playerY) / 10);

        // Keep the highest score when the player falls back down.
        if (newScore > this.points) {
            this.points = newScore;
        }
    }
//score number images
    show(numberImages) {
        push();
        imageMode(CORNER);
        blendMode(MULTIPLY); // Blend the JPGs' white backgrounds into the game.

        let digits = String(this.points);
        let digitSize = 36;

       let x = 15;

    for (let number of String(this.points)) {
    image(numberImages[number], x, 15, 36, 36);
    x = x + 26;
    }
    pop();
    }
}
