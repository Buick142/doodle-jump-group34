
function showMenu(title, start) {
    background(185, 183, 165);

    push();
    imageMode(CORNER);
    tint(255, 200);
    image(gamebg, 0, 0, width, height);
    pop();

    push();

    // Draw title
    imageMode(CENTER);
    let titlewidth = 480;
    let titleheight = 400;
    image(title, width / 2, height / 2 - 60, titlewidth, titleheight);

    // Start button dimensions
    let buttonwidth = 200;
    let buttonheight = 200;
    let buttonX = width / 2;
    let buttonY = height / 2 + 100;

    // Draw start button
    imageMode(CENTER);
    image(start, buttonX, buttonY, buttonwidth, buttonheight);

    pop();

    // Detect click inside start button
    if (startButtonClicked) {
        startButtonClicked = false;
        return true;
    }

    return false;
}
