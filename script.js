const canvas = document.getElementById("heartCanvas");
const ctx = canvas.getContext("2d");

let W, H;
let particles = [];
let stars = [];
let floatingHearts = [];

let time = 0;

const colors = [
    "#ff315f",
    "#ff77b7",
    "#ffffff",
    "#ff1493",
    "#ffb6d9",
    "#ff526f"
];

// Resize canvas

function resize() {

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    W = rect.width;
    H = rect.height;

    canvas.width = W * dpr;
    canvas.height = H * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createHeart();
    createStars();
}

// Mathematical heart shape

function heartPoint(t) {

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t);

    return { x, y };
}

// Create heart particles

function createHeart() {

    particles = [];

    const scale = Math.min(W / 38, H / 36) * 0.82;

    const cx = W / 2;
    const cy = H * 0.59;

    for (let i = 0; i < 1600; i++) {

        const t = Math.random() * Math.PI * 2;

        const p = heartPoint(t);

        const offset = Math.random() * 3 - 1.5;

        particles.push({

            x: cx + p.x * scale + offset,
            y: cy - p.y * scale + offset,

            size: Math.random() * 1.5 + 0.4,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ],

            phase: Math.random() * Math.PI * 2,

            speed: Math.random() * 0.03 + 0.01

        });
    }
}

// Background stars

function createStars() {

    stars = [];

    for (let i = 0; i < 160; i++) {

        stars.push({

            x: Math.random() * W,
            y: Math.random() * H,

            size: Math.random() * 1.5 + 0.2,

            phase: Math.random() * 10,

            speed: Math.random() * 0.03 + 0.01

        });
    }
}

// Floating hearts

function createFloatingHearts() {

    floatingHearts = [];

    for (let i = 0; i < 12; i++) {

        floatingHearts.push({

            x: Math.random() * W,
            y: Math.random() * H,

            size: Math.random() * 9 + 5,

            speed: Math.random() * 0.35 + 0.15,

            alpha: Math.random() * 0.6 + 0.2

        });
    }
}

// Draw stars

function drawStars() {

    stars.forEach(star => {

        const opacity =
            0.2 + Math.abs(
                Math.sin(time * star.speed + star.phase)
            ) * 0.8;

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255,190,220,${opacity})`;

        ctx.fill();

    });
}

// Draw glowing particles

function drawParticles() {

    particles.forEach(p => {

        const glow =
            0.5 + Math.sin(time + p.phase) * 0.5;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.globalAlpha = 0.4 + glow * 0.6;

        ctx.fillStyle = p.color;

        ctx.shadowBlur = 7;

        ctx.shadowColor = p.color;

        ctx.fill();

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

}

// Draw floating hearts

function drawFloatingHearts() {

    floatingHearts.forEach(h => {

        ctx.globalAlpha = h.alpha;

        ctx.font = `${h.size}px Arial`;

        ctx.fillStyle = "#ff4caa";

        ctx.fillText("♥", h.x, h.y);

        h.y -= h.speed;

        if (h.y < -20) {

            h.y = H + 20;

            h.x = Math.random() * W;

        }

    });

    ctx.globalAlpha = 1;

}

// Random sparkles

function drawSparkles() {

    if (Math.random() > 0.75) {

        const x = Math.random() * W;
        const y = Math.random() * H;

        ctx.beginPath();

        ctx.arc(x, y, 1.2, 0, Math.PI * 2);

        ctx.fillStyle = "#ffffff";

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ff70ad";

        ctx.fill();

        ctx.shadowBlur = 0;

    }
}

// Main animation

function animate() {

    ctx.clearRect(0, 0, W, H);

    time += 0.025;

    drawStars();

    drawParticles();

    drawFloatingHearts();

    drawSparkles();

    requestAnimationFrame(animate);

}

// Start animation

resize();

createFloatingHearts();

animate();

window.addEventListener("resize", resize);