let room = 1;

let lastMove = 0;
let moveDelay = 15;
let visitedRooms = [];
let soundContext;
let hasDragonKey = false;

async function setup() {
  createCanvas(600, 400);
  Img = await loadImage("DRAGON.png");
  textAlign(CENTER, CENTER);


 let img;

dragonImg = loadImage("DRAGON.png");
    
}
function draw() {

  // ROOM 1
  if (room === 1 && keyIsDown(RIGHT_ARROW) && frameCount > lastMove + moveDelay) {
    room = 4; // Goes to the fortune teller
    lastMove = frameCount;
  }
  if (room === 1 && keyIsDown(DOWN_ARROW) && frameCount > lastMove + moveDelay) {
    room = 3; // Goes to the dragon
    lastMove = frameCount;
  }

  
  // ROOM 2 (TRAP)
  if (room === 2 && keyIsDown(UP_ARROW) && frameCount > lastMove + moveDelay) {
    room = 1;
    lastMove = frameCount;
  }


  // ROOM 3 
  if (room === 3 && keyIsDown(UP_ARROW) && !hasDragonKey && frameCount > lastMove + moveDelay) { // Pick up torch
    hasDragonKey = true;
    lastMove = frameCount;
  }
    // Go back to start if torch is already collected
  if (room === 3 && keyIsDown(UP_ARROW) && hasDragonKey && frameCount > lastMove + moveDelay) {
    room = 1;
    hasDragonKey = false; // reset key if leaving room
    lastMove = frameCount;
  }
  
  // ROOM 4 (FORTUNE TELLER)
  if (room === 4 && keyIsDown(RIGHT_ARROW) && frameCount > lastMove + moveDelay) {
    room = 2; // Ignore, go to the princess
    lastMove = frameCount;
  }
  if (room === 4 && keyIsDown(DOWN_ARROW) && frameCount > lastMove + moveDelay) {
    room = 5; // Listen to fortune teller
    lastMove = frameCount;
  }

  
  // ROOM 5 (FORTUNE TELLER'S SPELL)
  if (room === 5 && keyIsDown(UP_ARROW) && frameCount > lastMove + moveDelay) {
    room = 1;
    lastMove = frameCount;
  }


  // ROOM 6 (FRIENDSHIP SUCCESS) - Requires Key
  if (room === 3 && keyIsDown(RIGHT_ARROW) && hasDragonKey && frameCount > lastMove + moveDelay) {
    room = 6;
    lastMove = frameCount;
  }

if (room === 6 && keyIsDown(UP_ARROW) && frameCount > lastMove + moveDelay) {
    room = 1;
    hasDragonKey = false;
    lastMove = frameCount;
  }
 
  // ROOM 1 - TOWER FRONT (Dark Pink)

  if (room === 1) {
    background(200, 80, 130);
    fill(0);  
    textSize(35);
    text("THE TOWER", width / 2, 60);

    fill(255);
    textSize(18);
    text("You are standing in front of a tall tower.", width / 2, 120);
    text("You see a princess on top, pointing towards a dragon.", width / 2, 150);

    fill(0);
    textSize(18);
    text("RIGHT ARROW → Go up the stairs", width / 2, 270);
    text("DOWN ARROW ↓ Fight the Dragon", width / 2, 295);
  }


  // ROOM 4 - THE STAIRS & FORTUNE TELLER (Purple)

  if (room === 4) {
    background(110, 50, 140);

    fill(255, 220, 100);
    textSize(35);
    text("THE FORTUNE TELLER", width / 2, 60);

    fill(255);
    textSize(18);
    text("On the stairs, a mysterious fortune teller blocks your path.", width / 2, 120);
    text("'I see grave danger... You will die very soon!'", width / 2, 150);

    textSize(45);
    text("🔮 👵", width / 2, 210);

    fill(255, 230, 100);
    textSize(17);
    text("RIGHT ARROW → Ignore and keep going to the princess", width / 2, 270);
    text("DOWN ARROW ↓ Listen to the fortune teller", width / 2, 305);
  }


  // ROOM 2 - TRAP (Dark Gray)

  if (room === 2) {
    background(80);

    fill(255, 180, 180);
    textSize(35);
    text("IT'S A TRAP!", width / 2, 70);

    textSize(20);
    text("You ignored the warning, reached the princess,", width / 2, 130);
    text("and she fed you to the dragon!", width / 2, 160);
    
    textSize(45);
    text("🐉 🍖", width / 2, 225);

    fill(255);
    textSize(18);
    text("UP ARROW ↑ Go Back to Start", width / 2, 310);
  }


  // ROOM 5 - MISTAKEN IDENTITY (Dark Blue)

  if (room === 5) {
    background(40, 50, 90);

    fill(255, 100, 100);
    textSize(35);
    text("MISTAKEN IDENTITY!", width / 2, 70);

    fill(255);
    textSize(18);
    text("You tried to listen, but the fortune teller shouts:", width / 2, 130);
    text("'Aha! My arch-enemy!' and zaps you with a spell!", width / 2, 160);

    textSize(45);
    text("🧙‍♀️ ⚡", width / 2, 225);

    fill(255);
    textSize(18);
    text("UP ARROW ↑ Go Back to Start", width / 2, 310);
  }


  // ROOM 3 - FRIENDSHIP (Red)

  if (room === 3) {
    background(200, 50, 50);

    fill(255, 230, 100);
    textSize(35);
    text("THE DRAGON'S LAIR", width / 2, 70);

    textSize(18);
    text("You stand before the dragon.", width / 2, 130);
    
    if (!hasDragonKey) {
      textSize(30);
      text("🔥🔥🔥🔥", width / 2, 180);
      fill(255);
      textSize(16);
      text("UP ARROW ↑ Pick up the Fire Torch", width / 2, 230);
      text("RIGHT ARROW → Try to befriend (Locked)", width / 2, 260);
    } else {
      fill(255, 230, 100);
      textSize(18);
      text("You have the torch! The dragon admires your courage.", width / 2, 180);
      textSize(45);
      text("🤝❤️‍🔥🐉", width / 2, 235);
      
      fill(255);
      textSize(16);
      text("UP ARROW ↑ Go Back to Start", width / 2, 310);
      text("RIGHT ARROW → See The Friendship", width / 2, 335);
    }
  }
  
if (room === 6) {
    background(50, 20, 250);

  image(Img, 150, 20); 

    fill(0);
    textSize(18);
    text("UP ARROW ↑ Go Back to Start", 300, 20);
  }

  fill(255);
  textSize(16);
  text("Status: Adventure Continues", width / 2, 375);

  // Tracking visited rooms 
  let alreadyVisited = false;

  for (let i = 0; i < visitedRooms.length; i++) {
    if (visitedRooms[i] === room) {
      alreadyVisited = true;
    }
  }

  if (!alreadyVisited) {
    visitedRooms.push(room);
  }

  fill(255);
  textSize(12);
  text("Rooms visited: " + visitedRooms.length + "/6", 510, 18);

  // Show success and failure states
  if (room === 2 || room === 5 || room === 6) {
    noStroke();

    if (room === 2) {
      fill(80);
    } else if (room === 5) {
      fill(40, 50, 90);
    } else {
      fill(50, 20, 250);
    }

    rect(150, 360, 300, 32);

    fill(255);
    textSize(18);

    if (room === 6) {
      text("YOU WIN!", width / 2, 375);
    } else {
      text("GAME OVER!", width / 2, 375);
    }
  }
}