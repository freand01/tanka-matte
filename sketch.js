/*******************************************************************************
 * SIMULERING: VAR SKA VI TANKA? (Matematiklek för barn)
 * * Beskrivning: 
 * En interaktiv p5.js-simulering designad för att lära barn avrundning. 
 * Genom tre nivåer får användaren se hur en bil ska hitta den närmaste 
 * tankstationen baserat på principerna för närmaste tiotal, hundratal 
 * och tusental på en tallinje.
 * * Funktioner:
 * - Klicka 1: Visar avstånden till de två närmaste stationerna.
 * - Klicka 2: Bilen kör automatiskt till den station som ligger närmast.
 * - Pausfunktion vid klick under körning.
 *******************************************************************************/
let state = "RUNNING"; // RUNNING, SHOW_STATS, MOVE, FINISHED
let a = 0, b = 100;
let p = 50;
let g1, g2;
let cycle = 0; // 0 = Tiotal, 1 = Hundratal, 2 = Tusental
let isPaused = false;
let carX;
let targetX;
let dist1, dist2;
let mode = 10; // Börjar med tiotal

function setup() {
  createCanvas(800, 400);
  startRound();
}

function draw() {
  background(240);
  
  // Rita titeln och frågan högst upp
  drawTitle();
  displayQuestion();
  
  // Rita vägen/tallinjen (som nu är inzoomad runt stationerna)
  drawRoad();
  
  if (state === "RUNNING") {
    drawStations();
    drawCar(carX);
  } else if (state === "SHOW_STATS") {
    drawStations();
    drawDistances();
    drawCar(carX);
  } else if (state === "MOVE") {
    drawStations();
    drawDistances();
    moveCar();
  }

  if (isPaused) {
    fill(0, 150);
    rect(0, 0, width, height);
    fill(255);
    textAlign(CENTER);
    textSize(30);
    text("PAUSAD - Klicka för att fortsätta", width / 2, height / 2);
  }
}

function drawTitle() {
  fill(0);
  noStroke();
  textSize(24);
  textAlign(CENTER);
  textStyle(BOLD);
  text("Var ska vi tanka?", width / 2, 40);
  textStyle(NORMAL);
}

function displayQuestion() {
  fill(50);
  textSize(18);
  textAlign(CENTER);
  
  let qText = "";
  if (mode === 10) qText = "Vilket är närmaste TIOTAL?";
  if (mode === 100) qText = "Vilket är närmaste HUNDRATAL?";
  if (mode === 1000) qText = "Vilket är närmaste TUSENTAL?";
  
  text(`Fråga ${cycle + 1} av 3: ${qText}`, width / 2, 80);
  
  textSize(14);
  fill(100);
  if (state === "RUNNING") text("Klicka på skärmen för att se avstånden!", width / 2, 110);
  if (state === "SHOW_STATS") text("Klicka igen för att köra bilen till närmaste station!", width / 2, 110);
}

function drawRoad() {
  stroke(120);
  strokeWeight(2);
  line(50, 220, 750, 220);
  
  // Vi ritar ut 6 streck på tallinjen för att hålla det rent och snyggt för barn
  let segments = 6;
  let step = (750 - 50) / segments;
  for (let i = 0; i <= segments; i++) {
    let x = 50 + i * step;
    stroke(120);
    line(x, 212, x, 228);
    
    noStroke();
    fill(50);
    textAlign(CENTER);
    textSize(14);
    
    // Beräknar värdet för tallinjens streck baserat på det inzoomade fönstret [a, b]
    let val = round(a + (i * (b - a) / segments));
    text(val, x, 250);
  }
}

function drawStations() {
  // Station 1 blir GRÖN, Station 2 blir RÖD
  drawStation(g1, color(0, 160, 50));
  drawStation(g2, color(230, 40, 40));
}

function drawStation(val, flagColor) {
  let x = map(val, a, b, 50, 750);
  
  // Rita flaggstång
  stroke(100);
  strokeWeight(3);
  line(x, 220, x, 160); 
  
  // Rita flagga med den färg som skickats in
  noStroke();
  fill(flagColor);
  triangle(x, 160, x + 25, 172, x, 184);
  
  // Stationens nummer/värde
  fill(0);
  textSize(15);
  textStyle(BOLD);
  textAlign(CENTER);
  text(val, x, 145);
  textStyle(NORMAL);
}

function drawCar(xPos) {
  let currentVal = round(map(xPos, 50, 750, a, b));
  
  // Text ovanför bilen som visar positionen
  fill(0, 0, 255);
  textSize(16);
  textStyle(BOLD);
  textAlign(CENTER);
  text(`Bil: ${currentVal}`, xPos, 190);
  textStyle(NORMAL);

  // Rita den lilla blåa bilen
  noStroke();
  fill(0, 100, 255);
  rect(xPos - 20, 202, 40, 16, 4); 
  rect(xPos - 12, 194, 24, 10, 4); 
  
  // Hjul
  fill(50);
  ellipse(xPos - 12, 218, 10, 10);
  ellipse(xPos + 12, 218, 10, 10);
  fill(200);
  ellipse(xPos - 12, 218, 4, 4);
  ellipse(xPos + 12, 218, 4, 4);
}

function drawDistances() {
  dist1 = abs(p - g1);
  dist2 = abs(p - g2);
  
  // Textreklam med färgmatchning för barnen
  textSize(16);
  textStyle(BOLD);
  fill(0, 140, 40); // Grön text
  textAlign(LEFT);
  text(`Avstånd till grön: ${dist1}`, 50, 290);
  
  fill(210, 30, 30); // Röd text
  textAlign(RIGHT);
  text(`Avstånd till röd: ${dist2}`, 750, 290);
  textStyle(NORMAL);
  
  let carXPos = map(p, a, b, 50, 750);
  let g1XPos = map(g1, a, b, 50, 750);
  let g2XPos = map(g2, a, b, 50, 750);
  
  // Rita den GRÖNA avståndssträckan på vägen
  stroke(0, 180, 50);
  strokeWeight(4);
  line(carXPos, 220, g1XPos, 220);
  
  // Rita den RÖDA avståndssträckan på vägen
  stroke(230, 40, 40);
  strokeWeight(4);
  line(carXPos, 220, g2XPos, 220);
  
  strokeWeight(1);
}

function startRound() {
  let maxRange;
  if (cycle === 0) {
    mode = 10;
    maxRange = 1000;
  } else if (cycle === 1) {
    mode = 100;
    maxRange = 10000;
  } else if (cycle === 2) {
    mode = 1000;
    maxRange = 100000;
  }
  
  p = floor(random(mode, maxRange - mode));
  
  g1 = floor(p / mode) * mode;
  g2 = ceil(p / mode) * mode;
  if (g1 === g2) g2 += mode;
  
  let padding = mode * 0.5; 
  a = g1 - padding;
  b = g2 + padding;
  
  carX = map(p, a, b, 50, 750);
  state = "RUNNING";
}

function moveCar() {
  let destX = map(targetX, a, b, 50, 750);
  if (abs(carX - destX) > 1) {
    carX += (destX - carX) * 0.05; 
    drawCar(carX);
  } else {
    carX = destX;
    p = targetX; 
    state = "RUNNING";
    nextCycle();
  }
}

function nextCycle() {
  cycle++;
  if (cycle >= 3) {
    state = "FINISHED";
    alert("Bra jobbat! Du har klarat alla tre nivåerna!");
    cycle = 0; 
    startRound();
  } else {
    startRound();
  }
}

function mousePressed() {
  if (state === "RUNNING") {
    state = "SHOW_STATS";
  } else if (state === "SHOW_STATS") {
    dist1 = abs(p - g1);
    dist2 = abs(p - g2);
    
    // Bilen kör fortfarande till den som är närmast
    targetX = dist1 < dist2 ? g1 : g2;
    state = "MOVE";
  } else if (state === "MOVE") {
    isPaused = !isPaused;
    if (!isPaused) loop();
    else noLoop();
  }
}