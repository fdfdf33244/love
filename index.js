const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Функция генерации координат сердца с наклоном и узким видом
function heart(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
    return [x, -y]; // меньшее растяжение по X для узкого сердца
}

// Частицы текста
let particles = [];
const particleCount = 400;

for (let i = 0; i < particleCount; i++) {
    const t = Math.random() * Math.PI * 2;
    const [x, y] = heart(t);
    particles.push({
        x: x * 15 + canvas.width / 2, // меньшее масштабирование для компактности
        y: y * 15 + canvas.height / 2,
        t: t,
        speed: 0.001 + Math.random() * 0.0005 // очень медленное движение
    });
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'pink';
    ctx.font = '14px Arial'; // чуть меньший текст
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    particles.forEach(p => {
        const [nx, ny] = heart(p.t);
        const x = nx * 15 + canvas.width / 2;
        const y = ny * 15 + canvas.height / 2;
        ctx.fillText('I Love You', x, y);
        p.t += p.speed;
    });

    requestAnimationFrame(animate);
}

animate();
