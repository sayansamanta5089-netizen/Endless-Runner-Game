
const canvas=document.getElementById('game');
const ctx=canvas.getContext('2d');

let player, obstacles, score, highScore, gameOver, speed;

function init(){
player={x:100,y:300,w:50,h:50,vy:0,jumping:false};
obstacles=[];
score=0;
gameOver=false;
speed=parseInt(document.getElementById('difficulty').value);
highScore=parseInt(localStorage.getItem('runner_high')||0);
}

document.addEventListener('keydown',e=>{
if((e.code==='Space'||e.key==='ArrowUp')&&!player.jumping){
player.vy=-15;
player.jumping=true;
}
});

function spawnObstacle(){
if(gameOver)return;
obstacles.push({x:900,y:320,w:40,h:80});
setTimeout(spawnObstacle,1500);
}

function update(){
if(gameOver)return;

player.y+=player.vy;
player.vy+=0.8;

if(player.y>=300){
player.y=300;
player.vy=0;
player.jumping=false;
}

for(let i=obstacles.length-1;i>=0;i--){
obstacles[i].x-=speed;

if(obstacles[i].x+obstacles[i].w<0){
obstacles.splice(i,1);
score+=10;
if(score>highScore){
highScore=score;
localStorage.setItem('runner_high',highScore);
}
continue;
}

let o=obstacles[i];
if(player.x<o.x+o.w &&
player.x+player.w>o.x &&
player.y<o.y+o.h &&
player.y+player.h>o.y){
gameOver=true;
}
}
}

function draw(){
ctx.clearRect(0,0,900,400);

ctx.fillStyle='green';
ctx.fillRect(0,350,900,50);

ctx.fillStyle='cyan';
ctx.fillRect(player.x,player.y,player.w,player.h);

ctx.fillStyle='red';
obstacles.forEach(o=>ctx.fillRect(o.x,o.y,o.w,o.h));

ctx.fillStyle='white';
ctx.font='28px Arial';
ctx.fillText('Score: '+score,20,40);
ctx.fillText('High Score: '+highScore,650,40);

if(gameOver){
ctx.font='50px Arial';
ctx.fillText('GAME OVER',280,180);
}
}

function loop(){
update();
draw();
requestAnimationFrame(loop);
}

document.getElementById('restart').onclick=()=>{
init();
spawnObstacle();
};

init();
spawnObstacle();
loop();
