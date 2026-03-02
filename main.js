const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 400;
canvas.height = 600;
let scor = 10;
const hitPoint = 10;
const misPenalty = 5;
const player = {
    x: canvas.width / 2 - 25, 
    y: canvas.height - 70,    
    width: 50,               
    height: 50,              
    color: '#00ff00'        
};
function draw() {
ctx.clearRect(0, 0, canvas.width, canvas.height);
ctx.fillStyle = player.color;
ctx.fillRect(player.x, player.y, player.width, player.height);
}
draw();
let rightPressed = false;
let leftPressed = false;
window.addEventListener('keydown', (e) => {
if (e.key === 'ArrowRight') {
        rightPressed = true;}
        if (e.key === 'ArrowLeft') {
        leftPressed = true;}
        });
        window.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowRight') {
        rightPressed = false; // 右フラグを下ろす
    }
    if (e.key === 'ArrowLeft') {
        leftPressed = false;  // 左フラグを下ろす
    }
});
draw();
requestAnimationFrame(gameLoop);
gameLoop();
