// Таймер до Нового года
const timer = () => {
    const endTime = new Date(`Dec 31, ${new Date().getFullYear()} 23:59:59`).getTime();
    const now = new Date().getTime();
    const diff = endTime - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = days.toString().padStart(2,'0');
    document.getElementById('hours').textContent = hours.toString().padStart(2,'0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2,'0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2,'0');
};
setInterval(timer, 1000);
timer();

// Падающий снег
const canvasSnow = document.getElementById('snow');
const ctxSnow = canvasSnow.getContext('2d');
canvasSnow.width = window.innerWidth;
canvasSnow.height = window.innerHeight;
const snowflakes = [];

function createSnowflakes() {
    const x = Math.random() * canvasSnow.width;
    const y = Math.random() * canvasSnow.height;
    const radius = Math.random() * 4 + 1;
    const speed = Math.random() * 1 + 0.5;
    snowflakes.push({x, y, radius, speed});
}
for(let i=0;i<150;i++) createSnowflakes();

function drawSnowflakes(){
    ctxSnow.clearRect(0,0,canvasSnow.width,canvasSnow.height);
    ctxSnow.fillStyle = 'white';
    ctxSnow.beginPath();
    snowflakes.forEach(flake=>{
        ctxSnow.moveTo(flake.x, flake.y);
        ctxSnow.arc(flake.x, flake.y, flake.radius, 0, Math.PI*2);
    });
    ctxSnow.fill();
    moveSnowflakes();
}
function moveSnowflakes(){
    snowflakes.forEach(flake=>{
        flake.y += flake.speed;
        if(flake.y>canvasSnow.height){flake.y=-flake.radius; flake.x=Math.random()*canvasSnow.width;}
    });
    requestAnimationFrame(drawSnowflakes);
}
drawSnowflakes();

// Мигающие огоньки елки
const lightsContainer = document.querySelector('.lights');
for(let i=0;i<20;i++){
    const light = document.createElement('div');
    light.className = 'light';
    light.style.top = Math.random()*250 + 'px';
    light.style.left = Math.random()*250 + 'px';
    light.style.backgroundColor = ['#ff0','#f00','#0f0','#0ff','#f0f'][Math.floor(Math.random()*5)];
    light.style.animationDuration = (Math.random()*1+0.5)+'s';
    lightsContainer.appendChild(light);
}

// Генератор поздравлений
const greetings = [
    "С Новым годом! Пусть сбудутся все мечты!",
    "Желаем счастья, радости и здоровья!",
    "Пусть каждый день нового года будет волшебным!",
    "Счастья, любви и ярких моментов!",
    "Новый год – новые возможности!"
];
document.getElementById('giftButton').addEventListener('click',()=>{
    const message = greetings[Math.floor(Math.random()*greetings.length)];
    document.getElementById('giftMessage').textContent = message;
    document.getElementById('greetingText').textContent = message;
});

// Фейерверки
const canvasFire = document.getElementById('fireworks');
const ctxFire = canvasFire.getContext('2d');
canvasFire.width = window.innerWidth;
canvasFire.height = window.innerHeight;
const fireworks = [];

class Firework{
    constructor(x,y){
        this.x = x;
        this.y = y;
        this.particles = [];
        for(let i=0;i<50;i++){
            const angle = Math.random()*2*Math.PI;
            const speed = Math.random()*5+2;
            this.particles.push({
                x:this.x, y:this.y, dx:Math.cos(angle)*speed, dy:Math.sin(angle)*speed, life:50+Math.random()*30, color:`hsl(${Math.random()*360},100%,50%)`
            });
        }
    }
    update(){
        this.particles.forEach(p=>{
            p.x+=p.dx; p.y+=p.dy; p.dy+=0.05; p.life--;
        });
        this.particles = this.particles.filter(p=>p.life>0);
    }
    draw(){
        this.particles.forEach(p=>{
            ctxFire.fillStyle = p.color;
            ctxFire.beginPath();
            ctxFire.arc(p.x,p.y,2,0,Math.PI*2);
            ctxFire.fill();
        });
    }
}
function animateFireworks(){
    ctxFire.clearRect(0,0,canvasFire.width,canvasFire.height);
    fireworks.forEach(fw=>{fw.update(); fw.draw();});
    requestAnimationFrame(animateFireworks);
}
animateFireworks();
window.addEventListener('click', e=>{
    fireworks.push(new Firework(e.clientX,e.clientY));
});

// Resize
window.addEventListener('resize',()=>{
    canvasSnow.width = window.innerWidth;
    canvasSnow.height = window.innerHeight;
    canvasFire.width = window.innerWidth;
    canvasFire.height = window.innerHeight;
});
