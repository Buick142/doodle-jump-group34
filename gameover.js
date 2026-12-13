function showGameover(score, gmeoverimg,start) {
    background(185, 183, 165);

    push();

    // Draw game over text
    imageMode(CENTER);

    let gifWidth = 300;
    let gifHeight = gmeoverimg.height * gifWidth / gmeoverimg.width;

    image(
    gmeoverimg,
    width / 2, height / 2 - 80,
    gifWidth, gifHeight
    );

    // Display final score
    push();
    imageMode(CORNER);
    blendMode(MULTIPLY); 
    let x = (width - String(score.points).length * 36) / 2;

    for (let number of String(score.points)) {
        image(numberImages[number], x, height / 2, 36, 36);
        x = x + 36;
    }

    pop();
    
    // Button: Back to start screen
    let buttonX = width / 2;
    let buttonY = height - 130;
    let buttonWidth = 200;
    let buttonHeight = 200;

    imageMode(CENTER);
    image(start, buttonX, buttonY, buttonWidth, buttonHeight);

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
