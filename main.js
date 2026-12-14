// Global variables
let player;
let score;
let numberImages = [];
let platforms = [];
let x = 250;
let y = 350;
let playerright;
let playerleft;
let cameraY = 0;
let playerimg;
let titleimg;
let gameStarted = false;
let maxHorizontalDistance = 70;
let verticalDistance = 75;
let gameOver = false;
let startimg;
let startButtonClicked = false;
let gameoverButtonClicked = false;

// Game Artstyle
function preload() {
    playerright = loadImage("./gif/walk_right.gif");
    playerleft = loadImage("./gif/walk_left.gif");
    playerimg = loadImage("./gif/player.gif"); 
    titleimg = loadImage("./gif/skyhopper.gif");
    startimg = loadImage("./gif/start.gif");
    gamebg = loadImage("./gif/background.gif");
    gmeoverimg = loadImage("./gif/gameover.png");
    for (let i = 0; i < 10; i++) {
       numberImages[i] = loadImage("./gif/number/" + i + ".jpg");
    }
}

// Game setup
function setup() {
    createCanvas(500, 500);
    frameRate(30);

    player = new Player(x, y);
    score = new Score(player.y);
    platforms.push(new Platform(210, 430));

    for(let i = 1; i < 7; i++) {
        let x = random(0, width - 80);
        let y = 430 - i * 75;

        let type = random(["normal", "moving", "breaking"]);
        platforms.push(new Platform(x, y, type));
    }
}

// Platform generation
function generatePlatforms() {
    let highestPlatform = platforms.reduce((prev, curr) => 
        prev.y < curr.y ? prev : curr
    );

    while(highestPlatform.y > -cameraY - height) {

        let minX = Math.max(0, highestPlatform.x - maxHorizontalDistance);
        let maxX = Math.min(width - 80, highestPlatform.x + maxHorizontalDistance);

        let newX = random(minX, maxX);
        let newY = highestPlatform.y - verticalDistance;

        let type = random(["normal", "moving", "breaking"]);
        platforms.push(new Platform(newX, newY, type));

        highestPlatform = { x: newX, y: newY };
    }
}

// Platform removal
function removePlatforms() {
    platforms = platforms.filter(platform => {
        // Remove broken platforms and platforms below the screen.
        return !platform.broken && platform.y + cameraY < height;
    });
}

// Trigger Game Over
function checkGameOver() {
    if (player.y > height - cameraY) {
        gameOver = true;
    }
}

// Buttons
function mousePressed() {
    if (!gameStarted && !gameOver) {
        startButtonClicked = true;
    }

    if (gameOver) {
        gameoverButtonClicked = true;
    }
}

// Reset game after Game Over
function resetGame() {
    playerright.pause();
    playerleft.pause();
    x = 250;
    y = 350;
    player = new Player(x, y);

    cameraY = 0;

    score = new Score(player.y);

    platforms = [];
    platforms.push(new Platform(210, 430));

    for (let i = 1; i < 7; i++) {
        let platformX = random(0, width - 80);
        let platformY = 430 - i * 75;

        let type = random(["normal", "moving", "breaking"]);
        platforms.push(new Platform(platformX, platformY, type));
    }
}

// Game engine
function draw() {
    if (!gameStarted) {
        gameStarted = showMenu(titleimg,startimg);
        return; // Keep the game still while the menu animation plays.
    }

    if (gameOver) {
        if (showGameover(score, gmeoverimg,startimg)) {
            resetGame();
            gameOver = false;
            gameStarted = false;
        }
        return;
    }

    background(185,183,165);
    // Background image
    push();
    imageMode(CORNER);
    tint(255, 100); // Set transparency to 100
    image(gamebg, 0, 0, width, height);
    pop();

    if (player.y < height / 2) {
        cameraY = Math.max(cameraY, height / 2 - player.y);
    }

    generatePlatforms();
    removePlatforms();
    push();
    translate(0, cameraY);
    // Each platform handles movement according to its type.
    for (let platform of platforms) {
        platform.move();
        platform.show();
    }
    // Player walking animation
    let img = playerimg;
    if (keyIsDown(65)) {
        img = playerleft;
        playerleft.play();
        playerright.pause();
    } else if (keyIsDown(68)) {
        img = playerright;
        playerright.play();
        playerleft.pause();
    } else {
        playerleft.pause();
        playerright.pause();
    }

    player.show(img);
    player.move();

    pop();

    // Check if the player has died
    checkGameOver();

    // Draw the score outside the camera translation so it stays on screen.
    score.update(player.y);
    score.show(numberImages);
}
