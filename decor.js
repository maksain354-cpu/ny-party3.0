const Decor = {
    init() {
        const container = document.getElementById('snow-box');
        if (!container) return;
        container.innerHTML = '';

        const flakes = ['❄', '❅', '✦', '•'];
        for (let i = 0; i < 18; i++) {
            const f = document.createElement('div');
            const isClose = i % 5 === 0;
            f.className = 'snowflake';
            f.innerText = flakes[i % flakes.length];
            f.style.left = Math.random() * 100 + '%';
            f.style.fontSize = (isClose ? 20 + Math.random() * 8 : 10 + Math.random() * 8) + 'px';
            f.style.opacity = isClose ? '0.85' : '0.4';
            f.style.animationDuration = (isClose ? 6 + Math.random() * 4 : 10 + Math.random() * 8) + 's';
            f.style.animationDelay = (-Math.random() * 10) + 's';
            container.appendChild(f);
        }
    },
    launchConfetti(count = 75) {
        const colors = ['#fef08a', '#f59e0b', '#38bdf8', '#ec4899', '#10b981', '#a855f7'];
        for (let i = 0; i < count; i++) {
            const c = document.createElement('div');
            c.className = 'confetti-piece';
            c.style.left = Math.random() * 100 + 'vw';
            c.style.background = colors[i % colors.length];
            c.style.animationDuration = (2.4 + Math.random() * 2.2) + 's';
            c.style.animationDelay = (Math.random() * 0.6) + 's';
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 5200);
        }
    }

};

document.addEventListener('DOMContentLoaded', () => Decor.init());
