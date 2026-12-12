import Player from "./player.js";
import Platform from "./platform.js";

let player;
let platforms = [];
let x = 250;
let y = 350;
let playerImg;
let cameraY = 0;
let maxHorizontalDistance = 100;
let verticalDistance = 75;

function preload() {
    playerImg = loadImage("Player.png");
}

function setup() {
    createCanvas(500, 500);

    player = new Player(x, y);
    platforms.push(new Platform(210, 430));

    for(let i = 1; i < 7; i++) {
        let x = random(0, width - 80);
        let y = 430 - i * 75;

        platforms.push(new Platform(x, y));
    }
}

function generatePlatforms() {
    let highestPlatform = platforms.reduce((prev, curr) => 
        prev.y < curr.y ? prev : curr
    );

    while(highestPlatform.y > cameraY - 500) {

        let minX = Math.max(0, highestPlatform.x - 100);
        let maxX = Math.min(width - 80, highestPlatform.x + 100);

        let newX = random(minX, maxX);
        let newY = highestPlatform.y - 75;

        platforms.push(new Platform(newX, newY));

        highestPlatform = { x: newX, y: newY };
    }
}

function removePlatforms() {
    platforms = platforms.filter(platform => {
        return platform.y + cameraY < height;
    });
}

function draw() {
    background(185,183,165);

    if (player.y < height / 2) {
        cameraY = height / 2 - player.y;
    }

    generatePlatforms();
    removePlatforms();

    push();
    translate(0, cameraY);

    for (let platform of platforms){
        platform.show();
    }
    player.show();
    player.move();

    pop();
}