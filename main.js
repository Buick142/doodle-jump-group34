import Player from "./player.js";
import Platform from "./platform.js";

let player;
let platforms = [];
let x = 250;
let y = 350;
let playerImg;
let cameraY = 0;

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
    let highestY = Math.min(...platforms.map(p => p.y));

    while(highestY > cameraY - 500) {
        let newX = random(0, width - 80);
        let newY = highestY - 75;

        platforms.push(new Platform(newX, newY));

        highestY = newY;
    }
}


function draw() {
    background(185,183,165);

    if (player.y < height / 2) {
        cameraY = height / 2 - player.y;
    }

    generatePlatforms();

    push();
    translate(0, cameraY);

    for (let platform of platforms){
        platform.show();
    }
    player.show();
    player.move();

    pop();
}