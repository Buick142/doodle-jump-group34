export default function showMenu(title) {
    background(185, 183, 165);

    push();

    // Keep the title centered and preserve its proportions.
    imageMode(CENTER);
    let titlewidth = Math.min(360, width - 40);
    let titleHeight = title.height * titlewidth / title.width;
    image(title, width / 2, height / 2 - 60, titlewidth, titleHeight);

    // Draw the Start button below the title.
    let buttonX = width / 2 - 75;
    let buttonY = height - 90;
    let buttonWidth = 150;
    let buttonHeight = 48;


    rectMode(CORNER);
    stroke(30);
    strokeWeight(2);
    fill(235);
    rect(buttonX, buttonY, buttonWidth, buttonHeight, 8);

    noStroke();
    fill(30);
    textAlign(CENTER, CENTER);
    textSize(24);
    text("Start", width / 2, buttonY + buttonHeight / 2);

    pop();

    // main.js uses this result to decide when to start the game.
    return mouseIsPressed;
}
