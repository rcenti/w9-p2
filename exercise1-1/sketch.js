let ballx = 585;
let bally;
let speed;
let batX = 50;
let batY = 300;
let batW;
let batH;

function setup() {
    createCanvas(600, 600);
    batW = width / 20;
    batH = height / 10;
    bally = random(0, 500);
    
    
}


function draw(){
    background(0);
     
    ball();
    bat();

}

function ball(){
    
    fill(252, 227, 3);
    ellipse(ballx, bally, 30, 30);
    speed = 5;
    ballx = ballx - speed;

    // position
    if (ballx < -15){
        ballx = width - 50;
        bally = random(0, 500);
    }

    // hit bat
    if (ballx >= batX){
        speed = 0; //WRONGGGGGG
    }
  
}

function bat(){
    rectMode(CENTER);
    fill(255);
    rect(batX, batY, batW, batH);

    // direction
    if (keyCode == UP_ARROW){
        batY -= 3;
    } else if (keyCode == DOWN_ARROW){
        batY += 3;
    }

    // where is it
    if (batY < batH/2){
        batY = batH / 2;
    } if (batY > height - batH / 2){
        batY = height - batH /2;
    }
        
    }




