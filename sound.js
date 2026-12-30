const Sound = {
    ctx: null,
    muted: false,

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioCtx();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    },

    toggleMute() {
        this.muted = !this.muted;
        if (!this.muted) this.init();
        return this.muted;
    },

    pop() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.09);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
    },

    reaction() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        [680, 1120].forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.06);
            gain.gain.setValueAtTime(0.3, now + i * 0.06);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.14);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.06);
            osc.stop(now + i * 0.06 + 0.14);
        });
    },

    join() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99].forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f, now + i * 0.08);
            gain.gain.setValueAtTime(0.2, now + i * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.25);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.08);
            osc.stop(now + i * 0.08 + 0.25);
        });
    },

    tick(urgent = false) {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(urgent ? 950 : 650, now);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.06);
    },

    fanfare() {
        if (this.muted) return;
        this.init();
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f, now + i * 0.11);
            gain.gain.setValueAtTime(0.22, now + i * 0.11);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.4);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + i * 0.11);
            osc.stop(now + i * 0.11 + 0.4);
        });
    },

    playBoard(effect) {
        if (this.muted) return;
        this.init();
        const ctx = this.ctx;
        const now = ctx.currentTime;

        if (effect === 'drumroll') {
            for (let i = 0; i < 14; i++) {
                const t = now + i * 0.065;
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(135, t);
                osc.frequency.exponentialRampToValueAtTime(52, t + 0.055);
                g.gain.setValueAtTime(0.18 + (i / 14) * 0.25, t);
                g.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
                osc.connect(g); g.connect(ctx.destination);
                osc.start(t); osc.stop(t + 0.06);
            }
            const buf = ctx.createBuffer(1, ctx.sampleRate * 0.6, ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
            const crash = ctx.createBufferSource();
            crash.buffer = buf;
            const hp = ctx.createBiquadFilter();
            hp.type = 'highpass';
            hp.frequency.value = 4000;
            const cg = ctx.createGain();
            cg.gain.setValueAtTime(0.3, now + 14 * 0.065);
            cg.gain.exponentialRampToValueAtTime(0.001, now + 14 * 0.065 + 0.6);
            crash.connect(hp); hp.connect(cg); cg.connect(ctx.destination);
            crash.start(now + 14 * 0.065);
        } else if (effect === 'glasses') {
            [0, 0.13].forEach((off, hit) => {
                [2100, 3150, 4200].forEach((freq, idx) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq + hit * 110, now + off);
                    g.gain.setValueAtTime(0.2 / (idx + 1), now + off);
                    g.gain.exponentialRampToValueAtTime(0.0001, now + off + 1.1);
                    osc.connect(g); g.connect(ctx.destination);
                    osc.start(now + off); osc.stop(now + off + 1.15);
                });
            });
        } else if (effect === 'laugh') {
            [420, 380, 340, 300, 260].forEach((freq, i) => {
                const t = now + i * 0.14;
                const osc = ctx.createOscillator();
                const filter = ctx.createBiquadFilter();
                const g = ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(freq, t);
                osc.frequency.exponentialRampToValueAtTime(freq * 0.75, t + 0.11);
                filter.type = 'bandpass';
                filter.frequency.value = 950;
                filter.Q.value = 2.2;
                g.gain.setValueAtTime(0.28, t);
                g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
                osc.connect(filter); filter.connect(g); g.connect(ctx.destination);
                osc.start(t); osc.stop(t + 0.12);
            });
        } else if (effect === 'horn') {
            [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(freq, now + i * 0.13);
                g.gain.setValueAtTime(0.18, now + i * 0.13);
                g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.13 + (i === 3 ? 0.5 : 0.12));
                osc.connect(g); g.connect(ctx.destination);
                osc.start(now + i * 0.13);
                osc.stop(now + i * 0.13 + (i === 3 ? 0.52 : 0.13));
            });
        }
    }
};

document.addEventListener('pointerdown', () => Sound.init(), { once: true });
