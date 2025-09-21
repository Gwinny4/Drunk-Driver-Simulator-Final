var player;
var cars;
var carSpawnTimer = 0;
var carSpawnInterval = 60;
var maxCars = 3;
var carIncreaseTimer = 0;
var carSpeed = 2;
var mode;
var score = 0;
// let startButton;
// let infoButton;
// let deadButton;

let plImg;
let hpImg;
let title;
let crash;
// let crImg;


function startGame() {
        mode = 1;
        document.getElementById("playButton").style.display = "none";
        document.getElementById("instructionsButton").style.display = "none"; 
}

function showInstructions() {
    alert('Press A and D to move!')
}
function restartGame() {
    score = 0;
    mode = 0;
    cars = [];
    player.x = 250;
    // setup();
    document.getElementById("restartButton").style.display = "none"
    document.getElementById("playButton").style.display = "block";
    document.getElementById("instructionsButton").style.display = "block";
    loop();

}

function preload(){
    bgImg = loadImage('images/bg.png');
    plImg = loadImage('images/player.png');
    hpImg = loadImage('images/forest.jpg');
    title = loadImage('images/title.png');
    crash = loadImage('images/crash.png');

    // crImg = loadImage('image/car');
    }
     
function setup() {
    new Canvas(500, 500);
    displayMode('centered');

    mode = 0;
    textSize(21);
    
    player = new Sprite();
    player.image = plImg;
    player.w = 26;
    player.h = 50;
    player.color = "purple";

    
    cars = [];

    
//     startButton = createButton('Press Me to Start');
//     startButton.position(200, 250);
//     startButton.mousePressed(() => {
//     mode = 1;
//     startButton.visible = false;
//     startButton.remove();
//     infoButton.remove();
// });

// infoButton = createButton('Instructions');
// infoButton.position(215, 300);
// infoButton.mousePressed(() =>{
// alert('Press A and D to move!')
// });
}

function draw() {

    // console.log("mode" + mode);
    console.log(mode);

    if (mode==0) {
        clear();
        // background(hpImg);
        background(crash);
        background(title);
        // text('Press enter to start',250,250);
        player.visible = false;
        // if(kb.pressed('enter')){
        //    mode = 1;
        // }
    }

    if (mode==1) {
        background(bgImg);
        player.visible = true;
        
        fill('black');
        text("Score: " + score, 20, 20);
        // console.log(score);

        player.vel.x = 0;
        if (player.x < (500 - (player.w * 0.5))) {
            if (kb.pressing('d')) {
                player.vel.x = 7;
            }
        }

        if (player.x > (0 + (player.w * 0.5))) {
            if (kb.pressing('a')) {
                player.vel.x = -7;
            }
        }

        camera.y = player.y;
        camera.zoom = 1;

        carManagement();

        for (let i = cars.length - 1; i >= 0; i--) {
            let car = cars[i];
            console.log(car);
            car.y += car.speed;

            fill(car.color);
            rect(car.x, car.y, car.w, car.h);

            let frontHitbox = { x: car.x, y: car.y - car.h * -0.75, w: car.w, h: car.h / 4 };
            let leftHitbox = { x: car.x - car.w * 0.0, y: car.y, w: car.w / 4, h: car.h - 15};
            let rightHitbox = { x: car.x + car.w * 0.75, y: car.y, w: car.w / 4, h: car.h - 15};

            // noFill();
            rect(frontHitbox.x, frontHitbox.y, frontHitbox.w, frontHitbox.h);

            // noFill();
            rect(leftHitbox.x, leftHitbox.y, leftHitbox.w, leftHitbox.h);

            // noFill();
            rect(rightHitbox.x, rightHitbox.y, rightHitbox.w, rightHitbox.h);

            if (checkCollision(player, frontHitbox)) {
                // console.log("Hit front");
                player.visible = false;
                mode=3;
                noLoop();

            }
            if (checkCollision(player, leftHitbox)) {
                // console.log("Hit left");
                score += 50;
                fill(0, 0, 0);
                cars.splice(i, 1); // Remove the car when hit
                // text("Score: " + score, 20, 20);
            }
            if (checkCollision(player, rightHitbox)) {
                // console.log("Hit right");
                score += 50;
                fill(0, 0, 0);
                cars.splice(i, 1);
                // text("Score: " + score, 20, 20);
            }


            if (car.y - car.h / 2 > height) {
                cars.splice(i, 1);
            }
    }
    }

     if (mode==3) {
        (clear);
        background('red');
        fill(0,0,0);
        text('Game Over you got ' + score ,250,250);
        player.visible = false;
        document.getElementById("restartButton").style.display = "block";

        // console.log("mode" + mode);
//         deadButton = createButton('Try again?');
//         deadButton.position(200, 250);
//         deadButton.mousePressed(() => {
//             mode = 0;
//             deadButton.visible = false;
//             deadButton.hide();
//     });
}}


class Car {
    constructor(x, y, carID) {
        this.x = x;
        this.y = y;
        this.w = 50;
        this.h = 50;
        this.color = color(random(255), random(255), random(255));
        this.carID = carID;
        // this.image = crImg;
        this.speed = carSpeed;
        carSpeed += 0.05;
    }
}

function carManagement() {
    carSpawnTimer++;
    carIncreaseTimer++;

    // maxCars= 1;

    if (carIncreaseTimer >= 600) {
        // maxCars++;
        carIncreaseTimer = 0;
    }

    if (carSpawnTimer >= carSpawnInterval && cars.length < maxCars) {

        let x = int(random(50, 450)); 
        cars.push(new Car(x, -50, cars.length)); 
        carSpawnTimer = 0;
    }
}

function checkCollision(sprite, box) {
    return (
        sprite.x + sprite.w / 2 > box.x - box.w / 2 &&
        sprite.x - sprite.w / 2 < box.x + box.w / 2 &&
        sprite.y + sprite.h / 2 > box.y - box.h / 2 &&
        sprite.y - sprite.h / 2 < box.y + box.h / 2
    );
}