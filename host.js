const Host = {
    el: null,
    canvas: null,
    ctx: null,
    bubbleEl: null,
    textEl: null,
    voiceBtn: null,
    mode: 'waist',
    emotion: 'normal',
    isSpeaking: false,
    blink: false,
    frameTick: 0,
    voicesList: [],
    voiceIdx: 0,
    voice: null,
    deepPitch: false,
    hideTimer: null,

    init() {
        if (this.el) return;
        const wrap = document.createElement('div');
        wrap.id = 'tv-host-box';
        wrap.style.cssText = 'position:fixed; bottom:6px; left:22px; z-index:45; display:flex; align-items:flex-end; gap:14px; pointer-events:none; transition:all 0.35s cubic-bezier(0.22,1,0.36,1);';

        const stage = document.createElement('div');
        stage.style.cssText = 'position:relative; display:flex; flex-direction:column; align-items:center; justify-content:flex-end;';

        const glow = document.createElement('div');
        glow.style.cssText = 'position:absolute; bottom:24px; width:170px; height:170px; border-radius:50%; background:radial-gradient(circle, rgba(250,204,21,0.28) 0%, rgba(56,189,248,0.12) 50%, transparent 72%); pointer-events:none;';

        const cv = document.createElement('canvas');
        cv.width = 64;
        cv.height = 88;
        cv.style.cssText = 'position:relative; width:210px; height:288px; image-rendering:pixelated; filter:drop-shadow(0 12px 24px rgba(0,0,0,0.85)); transition:all 0.3s ease; transform-origin:bottom center;';

        const controls = document.createElement('div');
        controls.style.cssText = 'display:flex; gap:5px; margin-top:4px; pointer-events:auto;';

        const vBtn = document.createElement('button');
        vBtn.innerText = '🎙️ Голос: Авто';
        vBtn.style.cssText = 'background:rgba(15,23,42,0.92); color:#fde68a; border:1.5px solid #fde68a; border-radius:10px; padding:4px 9px; font-family:Nunito,sans-serif; font-weight:800; font-size:0.75rem; cursor:pointer;';
        vBtn.onclick = () => this.cycleVoice();

        const pBtn = document.createElement('button');
        pBtn.innerText = 'Тон: Норма';
        pBtn.style.cssText = 'background:rgba(15,23,42,0.92); color:#38bdf8; border:1.5px solid #38bdf8; border-radius:10px; padding:4px 8px; font-family:Nunito,sans-serif; font-weight:800; font-size:0.75rem; cursor:pointer;';
        pBtn.onclick = () => {
            this.deepPitch = !this.deepPitch;
            pBtn.innerText = this.deepPitch ? 'Тон: Баритон' : 'Тон: Норма';
            this.say('Раз-два, проверка студийного микрофона!', 'cheers', null, true);
        };

        controls.appendChild(vBtn);
        controls.appendChild(pBtn);

        const bubble = document.createElement('div');
        bubble.style.cssText = 'max-width:390px; background:linear-gradient(155deg, rgba(30,27,75,0.97), rgba(15,23,42,0.98)); color:#fef08a; border:3px solid #fde68a; border-radius:22px 22px 22px 4px; padding:14px 18px; font-family:Nunito,sans-serif; font-weight:900; font-size:1.12rem; line-height:1.35; box-shadow:0 10px 0 #090d16, 0 18px 30px rgba(0,0,0,0.75); opacity:0; transform:translateY(12px) scale(0.95); transition:all 0.25s ease; margin-bottom:92px;';

        const badge = document.createElement('div');
        badge.innerText = '🎙️ ШОУМЕН АРКАДИЙ • В ЭФИРЕ';
        badge.style.cssText = 'font-size:0.75rem; color:#38bdf8; letter-spacing:1.2px; margin-bottom:4px;';

        const txt = document.createElement('div');
        bubble.appendChild(badge);
        bubble.appendChild(txt);
        stage.appendChild(glow);
        stage.appendChild(cv);
        stage.appendChild(controls);
        wrap.appendChild(stage);
        wrap.appendChild(bubble);
        document.body.appendChild(wrap);

        this.el = wrap;
        this.canvas = cv;
        this.ctx = cv.getContext('2d');
        this.bubbleEl = bubble;
        this.textEl = txt;
        this.voiceBtn = vBtn;

        this.loadVoice();
        if ('speechSynthesis' in window) window.speechSynthesis.onvoiceschanged = () => this.loadVoice();

        setInterval(() => {
            this.frameTick++;
            if (Math.random() < 0.08) {
                this.blink = true;
                setTimeout(() => { this.blink = false; }, 160);
            }
            this.render();
        }, 140);
    },

    loadVoice() {
        if (!('speechSynthesis' in window)) return;
        const all = window.speechSynthesis.getVoices();
        if (!all.length) return;
        const ru = all.filter(v => v.lang.toLowerCase().includes('ru'));
        this.voicesList = ru.length ? ru : all;
        const bestIdx = this.voicesList.findIndex(v => v.name.includes('Dmitry') || v.name.includes('Pavel') || v.name.includes('Yuri') || v.name.includes('Natural'));
        this.voiceIdx = bestIdx >= 0 ? bestIdx : 0;
        this.voice = this.voicesList[this.voiceIdx] || null;
        if (this.voice && this.voiceBtn) {
            const shortName = this.voice.name.replace('Microsoft ', '').replace(' Online (Natural)', '').slice(0, 14);
            this.voiceBtn.innerText = '🎙️ ' + shortName;
        }
    },

    cycleVoice() {
        if (!this.voicesList.length) this.loadVoice();
        if (!this.voicesList.length) {
            alert('В этом браузере нет голосовых пакетов. Откройте игру в Microsoft Edge для живого мужского голоса!');
            return;
        }
        this.voiceIdx = (this.voiceIdx + 1) % this.voicesList.length;
        this.voice = this.voicesList[this.voiceIdx];
        const shortName = this.voice.name.replace('Microsoft ', '').replace(' Online (Natural)', '').slice(0, 14);
        if (this.voiceBtn) this.voiceBtn.innerText = '🎙️ ' + shortName;
        this.say('Теперь я веду это новогоднее шоу! Поехали!', 'cheers', null, true);
    },
    setFraming(mode, emotion = 'normal') {
        this.init();
        this.mode = mode;
        this.emotion = emotion;
        if (mode === 'shoulders') {
            this.canvas.height = 50;
            this.canvas.style.width = '156px';
            this.canvas.style.height = '122px';
            this.bubbleEl.style.marginBottom = '34px';
            this.bubbleEl.style.maxWidth = '330px';
            this.bubbleEl.style.fontSize = '1rem';
        } else {
            this.canvas.height = 88;
            this.canvas.style.width = '210px';
            this.canvas.style.height = '288px';
            this.bubbleEl.style.marginBottom = '92px';
            this.bubbleEl.style.maxWidth = '390px';
            this.bubbleEl.style.fontSize = '1.12rem';
        }
        this.render();
    },

    currentUtt: null,
    speechQueue: [],

    say(text, emotion = 'normal', framing = null, speakAloud = true) {
        this.init();
        if (!this.voice) this.loadVoice();
        if (framing) this.setFraming(framing, emotion);
        else this.emotion = emotion;

        this.textEl.innerText = text;
        this.bubbleEl.style.opacity = '1';
        this.bubbleEl.style.transform = 'translateY(0) scale(1)';
        clearTimeout(this.hideTimer);

        const duration = Math.max(4800, text.length * 80);
        this.hideTimer = setTimeout(() => {
            this.bubbleEl.style.opacity = '0';
            this.bubbleEl.style.transform = 'translateY(12px) scale(0.95)';
            this.isSpeaking = false;
            if (this.emotion !== 'panic') this.emotion = 'normal';
        }, duration);

        if (!speakAloud || !('speechSynthesis' in window) || (typeof Sound !== 'undefined' && Sound.muted)) {
            this.isSpeaking = true;
            setTimeout(() => { this.isSpeaking = false; }, Math.min(duration, 2800));
            return;
        }

        try {
            window.speechSynthesis.cancel();
            const cleanText = text.replace(/[^\p{L}\p{N}\s.,!?—:-]/gu, '');
            // Разбиваем фразу на отдельные предложения, чтобы Edge не обрывал длинный поток
            this.speechQueue = cleanText.match(/[^.!?]+[.!?]*/g) || [cleanText];
            this.speechQueue = this.speechQueue.map(s => s.trim()).filter(Boolean);

            const speakNext = () => {
                if (!this.speechQueue.length) {
                    this.isSpeaking = false;
                    return;
                }
                const part = this.speechQueue.shift();
                const utt = new SpeechSynthesisUtterance(part);
                this.currentUtt = utt;
                if (this.voice) {
                    utt.voice = this.voice;
                } else {
                    utt.lang = 'ru-RU';
                }
                const isNeural = this.voice && this.voice.name.includes('Natural');
                utt.rate = isNeural ? 1 : (emotion === 'panic' ? 1.15 : 1.0);
                utt.pitch = isNeural ? 1 : (this.deepPitch ? 0.78 : 1.0);

                utt.onstart = () => { this.isSpeaking = true; };
                utt.onend = () => { setTimeout(speakNext, 120); };
                utt.onerror = () => { this.isSpeaking = false; };
                window.speechSynthesis.speak(utt);
            };

            setTimeout(speakNext, 90);
        } catch (e) {
            this.isSpeaking = false;
        }
    },

    render() {
        const c = this.ctx;
        if (!c) return;
        c.clearRect(0, 0, 64, this.canvas.height);
        const px = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
        const bob = this.isSpeaking ? (this.frameTick % 2) : 0;

        // Объёмная причёска с тенью, переходом и золотым бликом
        px(21, 3 + bob, 22, 3, '#0f172a');
        px(19, 5 + bob, 26, 5, '#1e293b');
        px(18, 9 + bob, 28, 6, '#334155');
        px(22, 4 + bob, 14, 2, '#64748b');
        px(24, 5 + bob, 8, 1, '#fde68a');
        px(18, 12 + bob, 3, 7, '#1e293b');
        px(43, 12 + bob, 3, 7, '#0f172a');

        // Голова, скулы, светотень и уши
        px(20, 12 + bob, 24, 21, '#fed7aa');
        px(20, 12 + bob, 3, 20, '#ffedd5');
        px(40, 12 + bob, 4, 21, '#fdba74');
        px(22, 31 + bob, 20, 3, '#fb923c');
        px(18, 19 + bob, 2, 7, '#fdba74');
        px(44, 19 + bob, 2, 7, '#f97316');

        // Выразительные брови
        const bY = this.emotion === 'panic' ? 14 : 16;
        px(22, bY + bob, 7, 2, '#0f172a');
        px(35, (this.emotion === 'smug' ? 14 : bY) + bob, 7, 2, '#0f172a');

        // Глаза с бликами и морганием
        if (this.blink) {
            px(22, 20 + bob, 7, 2, '#0f172a');
            px(35, 20 + bob, 7, 2, '#0f172a');
        } else {
            px(22, 18 + bob, 7, 5, '#ffffff');
            px(35, 18 + bob, 7, 5, '#ffffff');
            const look = (this.frameTick % 14 === 0) ? 1 : 0;
            px(24 + look, 19 + bob, 4, 4, '#1e3a8a');
            px(37 + look, 19 + bob, 4, 4, '#1e3a8a');
            px(25 + look, 20 + bob, 2, 2, '#0f172a');
            px(38 + look, 20 + bob, 2, 2, '#0f172a');
            px(24 + look, 19 + bob, 1, 1, '#ffffff');
            px(37 + look, 19 + bob, 1, 1, '#ffffff');
        }

        // Капля пота при таймере
        if (this.emotion === 'panic') {
            px(42, 16 + (this.frameTick % 3), 2, 5, '#38bdf8');
            px(42, 16 + (this.frameTick % 3), 1, 2, '#ffffff');
        }

        // Объёмный нос и румянец
        px(30, 21 + bob, 4, 6, '#fdba74');
        px(32, 22 + bob, 2, 5, '#f97316');
        px(21, 25 + bob, 4, 2, '#fb7185');
        px(39, 25 + bob, 4, 2, '#fb7185');

        // Рот и голливудская улыбка
        const open = this.isSpeaking && (this.frameTick % 2 === 0);
        if (this.emotion === 'laugh' || open) {
            px(26, 27 + bob, 12, 5, '#7f1d1d');
            px(27, 27 + bob, 10, 2, '#ffffff');
            px(28, 30 + bob, 8, 2, '#fb7185');
        } else if (this.emotion === 'panic') {
            px(28, 27 + bob, 8, 5, '#7f1d1d');
        } else {
            px(26, 28 + bob, 12, 2, '#9a3412');
            px(25, 27 + bob, 2, 1, '#9a3412');
            px(37, 27 + bob, 2, 1, '#9a3412');
        }

        // Шея, воротник и объёмная золотая бабочка
        px(28, 34 + bob, 8, 4, '#fdba74');
        px(22, 37 + bob, 20, 4, '#f8fafc');
        px(26, 38 + bob, 4, 4, '#d97706');
        px(34, 38 + bob, 4, 4, '#d97706');
        px(27, 39 + bob, 3, 2, '#facc15');
        px(34, 39 + bob, 3, 2, '#facc15');
        px(30, 38 + bob, 4, 4, '#fef08a');

        // Плечи и сапфировый 3D-смокинг с золотыми лацканами
        px(12, 41, 40, 9, '#1d4ed8');
        px(12, 41, 4, 9, '#3b82f6');
        px(48, 41, 4, 9, '#1e3a8a');
        px(22, 41, 4, 9, '#f59e0b');
        px(38, 41, 4, 9, '#f59e0b');
        px(23, 41, 2, 9, '#fef08a');
        px(39, 41, 2, 9, '#fef08a');
        px(26, 42, 12, 8, '#ffffff');

        if (this.mode === 'shoulders') return;

        // === ПОЯСНОЙ ПЛАН: СМОКИНГ, МИКРОФОН, БОКАЛ И 3D-КАФЕДРА ШОУ ===
        px(14, 50, 36, 22, '#1e3a8a');
        px(14, 50, 4, 22, '#2563eb');
        px(25, 50, 14, 22, '#ffffff');
        px(24, 50, 2, 18, '#facc15');
        px(38, 50, 2, 18, '#facc15');
        px(31, 52, 2, 2, '#0f172a');
        px(31, 58, 2, 2, '#0f172a');

        // Левая рука с ретро-микрофоном
        px(7, 45, 6, 18, '#1d4ed8');
        px(7, 61, 6, 5, '#fed7aa');
        px(9, 49, 3, 12, '#475569');
        px(7, 42, 7, 7, '#cbd5e1');
        px(8, 43, 3, 3, '#ffffff');
        px(9, 45, 3, 2, '#fde68a');

        // Правая рука (поднимает бокал с шампанским)
        if (this.emotion === 'cheers' || this.emotion === 'laugh') {
            px(51, 38, 6, 16, '#1d4ed8');
            px(51, 34, 6, 5, '#fed7aa');
            px(53, 28, 2, 6, '#e2e8f0');
            px(49, 19, 10, 9, '#bae6fd');
            px(50, 22, 8, 6, '#fde68a');
            px(51, 20, 2, 6, '#ffffff');
        } else {
            px(51, 45, 6, 18, '#1d4ed8');
            px(51, 61, 6, 5, '#fed7aa');
        }

        // Студийная 3D-кафедра шоу внизу
        px(6, 70, 52, 3, '#fef08a');
        px(8, 73, 48, 15, '#0f172a');
        px(8, 73, 4, 15, '#1e293b');
        px(12, 76, 40, 9, '#311066');
        px(14, 78, 36, 5, '#f59e0b');
        px(18, 79, 28, 3, '#fef08a');
    },
    lines: {
        join: [
            "Ого, {name} в здании! Прячьте оливье и мандарины!",
            "Встречаем {name}! Надеюсь, чувства юмора хватит до курантов!",
            "{name} зашёл! Ну всё, теперь вечеринка официально началась!",
            "А вот и {name}! Сразу видно — человек пришёл за короной!"
        ],
        timeLow: [
            "Тик-так! Осталось 5 секунд, шевелите пальцами!",
            "Время тает быстрее снеговика в бане! Жмите скорее!",
            "Пять секунд! Кто не успел — тот чистит картошку на весь стол!"
        ],
        roastSlow: [
            "Видимо, кто-то уснул лицом в салате и не успел ответить!",
            "Эх, время вышло! Кто-то слишком долго сочинял шедевр!",
            "Ну вот, опять кто-то тормозит быстрее прошлогоднего интернета!"
        ],
        voteTime: [
            "Смотрим на экран и голосуем! Свой вариант выбирать нельзя, хитрецы!",
            "Выбираем самый смешной ответ! Не жмитесь на голоса!"
        ],
        grinchStart: [
            "Внимание! Среди вас завёлся Тайный Гринч. Рисуем быстро и без палева!",
            "Гринч не знает секретное слово и будет выкручиваться. Выведите его на чистую воду!"
        ],
        crocStart: [
            "{name} выходит в центр! Ни звука, только хардкорная пантомима!",
            "Все глаза на {name}! Покажи так, чтобы даже соседи за стеной угадали!"
        ],
        betsStart: [
            "Финальные ставки! Самое время рискнуть всем и удвоить очки — или красиво всё слить!",
            "Ва-банк или осторожность? Делайте ваши тайные ставки, господа!"
        ],
        winner: [
            "Фанфары! {name} забирает корону вечера! Наливаем шампанское победителю!",
            "Абсолютный чемпион новогоднего переполоха — {name}! Аплодисменты!"
        ]
    },

    sayRandom(category, vars = {}, emotion = 'normal', framing = null) {
        const list = this.lines[category];
        if (!list || !list.length) return;
        let msg = list[Math.floor(Math.random() * list.length)];
        Object.keys(vars).forEach(k => { msg = msg.replace(`{${k}}`, vars[k]); });
        this.say(msg, emotion, framing);
    }
};
