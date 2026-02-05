let x = 10;
let y = 325;
let speed = 5;

// Physics
let yVelocity = 0;
let gravity = 0.8;
let jumpForce = -12;
let isGrounded = false;

function setup() {
  createCanvas(1277, 700);
}

// This function replaces your old pattern array
// It returns 1 (safe) or 0 (lava) based on the block index
function getBlockType(i) {
  // We use a sine wave to create "islands"
  // If sin is high, it's ground. If low, it's lava.
  let noiseValue = sin(i * 0.8); 
  return noiseValue > -0.4 ? 1 : 0;
}

function draw() {
  background("blue");

  let cameraX = -x + width / 4;

  push();
  translate(cameraX, 0);

  // --- PHYSICS LOGIC ---
  let currentBlockIndex = Math.floor((x + 25) / 50);
  let whatIsUnderMe = getBlockType(currentBlockIndex);

  yVelocity += gravity;
  y += yVelocity;

  if (whatIsUnderMe == 1 && y >= 325) {
    y = 325;
    yVelocity = 0;
    isGrounded = true;
  } else {
    isGrounded = false;
  }

  // Fall reset
  if (y > height) {
    x = 10;
    y = 325;
    yVelocity = 0;
  }

  // --- DRAW WORLD ---
  // We only draw blocks near the player to keep the game fast
  let startBlock = Math.floor(x / 50) - 10;
  let endBlock = startBlock + 40;

  for (let i = startBlock; i < endBlock; i++) {
    let blockX = i * 50;
    let type = getBlockType(i);
    
    fill(type == 1 ? "grey" : "red");
    square(blockX, 375, 50);
  }

  // --- DRAW PLAYER ---
  fill("pink");
  square(x, y, 50);

  pop();

  // --- CONTROLS ---
  if (keyIsDown(LEFT_ARROW)) x -= speed;
  if (keyIsDown(RIGHT_ARROW)) x += speed;
  if ((keyIsDown(UP_ARROW) || keyIsDown(32)) && isGrounded) {
    yVelocity = jumpForce;
    isGrounded = false;
  }

  x = max(0, x);
}