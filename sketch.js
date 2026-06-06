const num = 200;
const noiseScale = 0.001
const particles = [];

function setup() {
    createCanvas(windowWidth, windowHeight);
  for(let i = 0; i < num; i++) {
    particles.push(createVector(random(width), random(height)))
    stroke("#8a090b")
            strokeWeight(2);

  }
}

function draw() {
  background("transparent");
  
  for (let i = 0; i < num; i++) {
    let p = particles[i]
    point(p.x, p.y)
    let n = noise(p.x * noiseScale, p.y * noiseScale);
    let a = TAU * n
    p.x += cos(a) 
    p.y += sin(a)
    if (!onScreen(p)) {
      p.x = random(width)
      p.y = random(height)
    }
  }
}

function mousePressed() {
  noiseSeed(millis())
}

function onScreen(v) {
  return v.x >= 0 && v.x <= width && v.y >= 0 && v.y <= height;
}