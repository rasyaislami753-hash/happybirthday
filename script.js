const canvas = document.getElementById('rainCanvas');
const ctx = canvas.getContext('2d');
const music = document.getElementById('birthdayMusic');
const btnStart = document.getElementById('btnStart');
const startOverlay = document.getElementById('start-overlay');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let raindrops = [];
function createDrop() {
    return { x: Math.random() * canvas.width, y: Math.random() * -canvas.height, length: Math.random() * 20 + 10, speed: Math.random() * 4 + 2, opacity: Math.random() * 0.5 + 0.3 };
}
for(let i=0; i<150; i++) raindrops.push(createDrop());

function drawRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    raindrops.forEach(d => {
        ctx.beginPath(); ctx.strokeStyle = `rgba(255, 105, 180, ${d.opacity})`; ctx.lineWidth = 1.5;
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x, d.y + d.length); ctx.stroke();
        d.y += d.speed; if(d.y > canvas.height) d.y = -20;
    });
    requestAnimationFrame(drawRain);
}

btnStart.addEventListener('click', () => {
    startOverlay.style.display = 'none';
    music.play();
    drawRain();
    startCountdown();
});

function startCountdown() {
    const sec1 = document.getElementById('section1');
    sec1.classList.replace('hidden', 'active');
    let count = 3;
    const timer = setInterval(() => {
        count--;
        if(count > 0) {
            document.getElementById('countdown').innerText = count;
        } else {
            clearInterval(timer);
            document.getElementById('countdown').classList.add('hidden');
            document.getElementById('greeting').classList.remove('hidden');
            setTimeout(() => {
                sec1.classList.replace('active', 'hidden');
                document.getElementById('section2').classList.replace('hidden', 'active');
            }, 4000); // Waktu baca teks judul lebih lama
        }
    }, 1000);
}

const papers = document.querySelectorAll('.paper');
let currentIdx = 0;
papers.forEach((p, i) => {
    p.addEventListener('click', () => {
        if (i === currentIdx) {
            p.classList.add('flipped');
            setTimeout(() => { p.style.zIndex = i + 1; }, 500);
            currentIdx++;
            if (currentIdx === papers.length) {
                setTimeout(() => {
                    document.getElementById('section2').classList.replace('active', 'hidden');
                    document.getElementById('book').style.display = 'none';
                    startFinalAnim();
                }, 2000);
            }
        }
    });
});

function startFinalAnim() {
    const sec3 = document.getElementById('section3');
    sec3.classList.replace('hidden', 'active');
    document.getElementById('heart-path').classList.add('draw-heart');
    setTimeout(() => { document.querySelector('.photo-center').classList.add('show'); }, 1500);
    setTimeout(() => { document.querySelector('.scroll-text-container').classList.add('show'); }, 2500);
}