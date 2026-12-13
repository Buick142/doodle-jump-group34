function showGameover(score) {
    background(185, 183, 165);

    push();

    // Draw game over text
    textAlign(CENTER, CENTER);
    textSize(48);
    fill(30);
    noStroke();
    text("GAME OVER", width / 2, height / 2 - 80);

    // Display final score
    textSize(28);
    text("YOUR SCORE: " + score.points, width / 2, height / 2 - 35);

    // Button: Back to start screen
    let buttonX = width / 2;
    let buttonY = height - 130;
    let buttonWidth = 300;
    let buttonHeight = 48;

    rectMode(CENTER);
    stroke(30);
    strokeWeight(2);
    fill(235);
    rect(buttonX, buttonY, buttonWidth, buttonHeight, 8);

    noStroke();
    fill(30);
    textAlign(CENTER, CENTER);
    textSize(24);
    text("Back to start screen", buttonX, buttonY);

    pop();

    // Check if mouse is inside button
    if (gameoverButtonClicked) {
        gameoverButtonClicked = false;

        if (
            mouseX > buttonX - buttonWidth / 2 &&
            mouseX < buttonX + buttonWidth / 2 &&
            mouseY > buttonY - buttonHeight / 2 &&
            mouseY < buttonY + buttonHeight / 2
        ) {
            return true;
        }
    }

    return false;
}
