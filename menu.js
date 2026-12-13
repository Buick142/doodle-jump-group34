function showMenu(title,start) {
    background(185, 183, 165);
    push();
    imageMode(CORNER);
    tint(255, 200); // Set transparency to 150
    image(gamebg, 0, 0, width, height);
    pop();

    push();

    // Keep the title centered and preserve its proportions.
    imageMode(CENTER);
    let titlewidth = 480;
    let titleheight = 400;
    image(title, width / 2, height / 2 - 60, titlewidth, titleheight);

    // Draw the Start button below the title.
    let buttonwidth = 200;
    let buttonheight = 200;
    imageMode(CENTER);
    image(start, width / 2, height / 2 + 100, buttonwidth, buttonheight);

    pop();

    // main.js uses this result to decide when to start the game.
    return mouseIsPressed;
}
