window.addEventListener('load', function() {
    const canvas = document.getElementById('sunriseCanvas');
    if (!canvas) {
        console.error('Canvas element not found!');
        return;
    }
    const ctx = canvas.getContext('2d');

    // Hearts animation
    const hearts = [];
    const numHearts = 50;

    // Stars animation
    const stars = [];
    const numStars = 200;

    function init() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        hearts.length = 0; 
        for (let i = 0; i < numHearts; i++) {
            hearts.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 20 + 10,
                speed: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.3
            });
        }

        stars.length = 0;
        for (let i = 0; i < numStars; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: Math.random() * 1.5 + 0.5,
                opacity: Math.random() * 0.5 + 0.5,
                twinkleSpeed: Math.random() * 0.015 + 0.005
            });
        }
    }

    function drawHearts() {
        ctx.fillStyle = `rgba(255, 105, 180, 1)`;
        for (let i = 0; i < hearts.length; i++) {
            const heart = hearts[i];
            ctx.globalAlpha = heart.opacity;
            ctx.font = `${heart.size}px Arial`;
            ctx.fillText('♥', heart.x, heart.y);
            heart.y += heart.speed;
            if (heart.y > canvas.height + heart.size) {
                heart.y = -heart.size;
                heart.x = Math.random() * canvas.width;
            }
        }
        ctx.globalAlpha = 1;
    }

    function drawStars(time) {
        for (let i = 0; i < stars.length; i++) {
            const star = stars[i];
            const twinkle = Math.sin(time * star.twinkleSpeed) * 0.5 + 0.5;
            ctx.globalAlpha = star.opacity * twinkle;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.radius, 0, 2 * Math.PI);
            ctx.fillStyle = 'white';
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    function draw(time) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        ctx.fillStyle = '#000020';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        drawStars(time / 1000);
        drawHearts();
        requestAnimationFrame(draw);
    }

    // --- Initial Setup ---
    init();
    requestAnimationFrame(draw);

    window.addEventListener('resize', init);

    // --- Date and Time Display ---
    const dateTimeContainer = document.getElementById('datetime-container');
    function updateDateTime() {
        const now = new Date();
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        const date = now.toLocaleDateString('es-ES', options);
        const time = now.toLocaleTimeString('es-ES');
        dateTimeContainer.innerHTML = `<div>${date}</div><div>${time}</div>`;
    }
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // --- Copyright ---
    const copyrightEl = document.getElementById('copyright');
    if (copyrightEl) {
        const currentYear = new Date().getFullYear();
        copyrightEl.innerHTML = `&copy; ${currentYear} Erick - Hecho con amor`;
    }
});