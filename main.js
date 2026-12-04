let player;
let platforms = [];
let x = 250;
let y = 350;

function setup() {
    createCanvas(500, 500);

    player = new Player(x, y);

    platforms.push(new Platform(210, 430));

    for(let i = 1; i < 7; i++) {
        
    }
}

function draw() {
    background(0, 255, 255);
}