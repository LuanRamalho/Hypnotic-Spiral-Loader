const canvas = document.getElementById("spiral");
const ctx = canvas.getContext("2d");
let w, h;
function resize() {
w = canvas.width = window.innerWidth;
h = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();
let t = 0;
function draw() {
ctx.clearRect(0, 0, w, h);
ctx.translate(w / 2, h / 2);
for (let i = 0; i < 400; i++) {
const angle = i * 0.15 + t;
const radius = i * 0.5 + Math.sin(t + i * 0.1) * 10;
const x = Math.cos(angle) * radius;
const y = Math.sin(angle) * radius;
ctx.fillStyle = `rgba(120,255,200,${1 - i / 400})`;
ctx.beginPath();
ctx.arc(x, y, 2, 0, Math.PI * 2);
ctx.fill();
}
ctx.setTransform(1, 0, 0, 1, 0, 0);
t += 0.02;
requestAnimationFrame(draw);
}
draw();