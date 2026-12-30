const Game = {
    players: {},
    playerList: [],
    timer: null,
    timeLeft: 0,

    // Память сыгранных заданий (чтобы не повторялись при новой партии)
    used: { r1: new Set(), r2: new Set(), r3: new Set(), r4: new Set(), r5: new Set(), croc: new Set(), memes: new Set() },

    crocQueue: [],
    crocIdx: 0,
    crocWord: '',
    crocDone: false,
    finalBets: {},

    whoList: [],
    whoIdx: 0,
    whoVotes: {},

    r1Questions: [],
    r1Idx: 0,
    r1Answers: {},
    r1Votes: {},

    secretWord: '',
    grinchId: '',
    drawings: {},
    grinchVotes: {},

    bluffItems: [],
    bluffIdx: 0,
    bluffLies: {},
    bluffVotes: {},

    blitzList: [],
    blitzIdx: 0,
    blitzStartTime: 0,
    blitzAnswers: {},
    blitzStreaks: {},

    memeCaptions: {},
    memeVotes: {},

    pickUnique(arr, usedSet, count) {
        let available = arr.map((item, idx) => ({ item, idx })).filter(x => !usedSet.has(x.idx));
        if (available.length < count) {
            usedSet.clear();
            available = arr.map((item, idx) => ({ item, idx }));
        }
        available.sort(() => Math.random() - 0.5);
        const chosen = available.slice(0, count);
        chosen.forEach(x => usedSet.add(x.idx));
        return chosen.map(x => x.item);
    },

    start(playersObj) {
        Sound.init();
        Network.broadcast({ type: 'RESET_GAME' });
        this.players = playersObj;
        this.playerList = Object.values(playersObj);
        this.playerList.forEach(p => {
            p.score = 0;
            p.stats = { jokes: 0, bluffs: 0, speed: 0, memes: 0 };
        });

        this.showRoundIntro(
            'РАУНД 1',
            'Новогодний Смехлыст',
            'На экране появится вопрос с подвохом. Напишите самый смешной ответ в телефоне, а затем голосуйте за лучшую шутку!',
            '+100 очков за каждый голос',
            () => this.startRound1()
        );
    },

    showRoundIntro(badge, title, rules, reward, onComplete) {
        Sound.fanfare();
        UI.showScreen('intro-screen');
        document.getElementById('intro-badge').innerText = badge;
        document.getElementById('intro-title').innerText = title;
        document.getElementById('intro-rules').innerText = rules;
        document.getElementById('intro-reward').innerText = reward;
        if (typeof Host !== 'undefined') Host.say(`${badge}. ${title}! ${rules}`, 'cheers', 'waist');

        Network.broadcast({ type: 'WAIT', msg: `${badge}: ${title} — читайте правила на экране!` });

        const skipBtn = document.getElementById('intro-skip-btn');
        skipBtn.onclick = () => {
            clearInterval(this.timer);
            onComplete();
        };

        this.startTimer(8,
            (t) => document.getElementById('intro-timer').innerText = t,
            () => onComplete()
        );
    },

    startTimer(seconds, onTick, onEnd) {
        clearInterval(this.timer);
        this.timeLeft = seconds;
        onTick(this.timeLeft);
        Network.broadcast({ type: 'TIMER_START', seconds: seconds });

        this.timer = setInterval(() => {
            this.timeLeft--;
            onTick(this.timeLeft);
            if (this.timeLeft === 5 && typeof Host !== 'undefined') Host.sayRandom('timeLow', {}, 'panic', 'shoulders');
            if (this.timeLeft > 0 && this.timeLeft <= 5) {
                Sound.tick(this.timeLeft <= 2);
            }
            if (this.timeLeft <= 0) {
                clearInterval(this.timer);
                Network.broadcast({ type: 'TIMER_STOP' });
                onEnd();
            }
        }, 1000);
    },

    // ================= РАУНД 1: СМЕХЛЫСТ =================
    startRound1() {
        this.r1Questions = this.pickUnique(GAME_DATA.quiplashPrompts, this.used.r1, 3);
        this.r1Idx = 0;
        this.nextR1Question();
    },

    nextR1Question() {
        if (this.r1Idx >= this.r1Questions.length) {
            this.showLeaderboard('Итоги 1-го раунда', () => {
                this.showRoundIntro(
                    'РАУНД 2',
                    'Тайный Гринч',
                    'Все рисуют одно и то же слово, кроме одного игрока — Гринча. Угадайте, чей рисунок не в тему!',
                    '+200 мирным за поимку или +400 Гринчу',
                    () => this.startRound2()
                );
            }, 'Перейти ко 2-му раунду');
            return;
        }

        const qText = this.r1Questions[this.r1Idx];
        this.r1Answers = {};
        this.r1Votes = {};

        UI.showScreen('r1-write-screen');
        document.getElementById('r1-step-tv').innerText = `Вопрос ${this.r1Idx + 1} из ${this.r1Questions.length}`;
        document.getElementById('r1-question-tv').innerText = qText;
        document.getElementById('r1-progress').innerText = `Готово ответов: 0 из ${this.playerList.length}`;
        if (typeof Host !== 'undefined') Host.say(qText, 'normal', 'shoulders');

        Network.broadcast({
            type: 'R1_WRITE',
            step: `Вопрос ${this.r1Idx + 1} из ${this.r1Questions.length}`,
            question: qText
        });

        this.startTimer(45,
            (t) => document.getElementById('r1-timer').innerText = t,
            () => this.beginR1Voting()
        );
    },

    receiveAnswer(peerId, text) {
        if (this.r1Answers[peerId] !== undefined) return;
        Sound.pop();
        this.r1Answers[peerId] = text.trim() || '(промолчал)';
        document.getElementById('r1-progress').innerText = `Готово ответов: ${Object.keys(this.r1Answers).length} из ${this.playerList.length}`;

        if (Object.keys(this.r1Answers).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.beginR1Voting(), 700);
        }
    },

    beginR1Voting() {
        this.playerList.forEach(p => {
            if (!this.r1Answers[p.id]) this.r1Answers[p.id] = '(уснул в оливье)';
        });

        UI.showScreen('r1-vote-screen');
        document.getElementById('duel-question').innerText = this.r1Questions[this.r1Idx];
        if (typeof Host !== 'undefined') Host.sayRandom('voteTime', {}, 'smug', 'shoulders');

        const grid = document.getElementById('r1-answers-grid');
        grid.innerHTML = '';

        const entries = Object.entries(this.r1Answers).map(([id, text]) => ({ id, text }));
        entries.sort(() => Math.random() - 0.5);

        entries.forEach(item => {
            const card = document.createElement('div');
            card.className = 'duel-card';
            card.innerHTML = `<div>«${item.text}»</div><div class="author-chip" id="r1-author-${item.id}"></div>`;
            grid.appendChild(card);
        });

        this.playerList.forEach(p => {
            const options = entries.filter(e => e.id !== p.id);
            Network.sendToPlayer(p.id, { type: 'R1_VOTE', options: options, canReact: true });
        });

        this.startTimer(25,
            (t) => document.getElementById('vote-timer').innerText = t,
            () => this.revealR1Results()
        );
    },

    receiveVote(peerId, authorId) {
        if (this.r1Votes[peerId] || peerId === authorId) return;
        Sound.pop();
        this.r1Votes[peerId] = authorId;

        if (Object.keys(this.r1Votes).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.revealR1Results(), 500);
        }
    },

    revealR1Results() {
        Sound.fanfare();
        const counts = {};
        Object.values(this.r1Votes).forEach(id => { counts[id] = (counts[id] || 0) + 1; });

        this.playerList.forEach(p => {
            const votes = counts[p.id] || 0;
            const pts = votes * 100;
            p.score += pts;
            if (p.stats) p.stats.jokes += votes;
            const el = document.getElementById('r1-author-' + p.id);
            if (el) el.innerHTML = `${Avatars.renderImg(p.avatar, 42)} <span>${p.name} (+${pts})</span>`;
        });

        setTimeout(() => {
            this.r1Idx++;
            this.nextR1Question();
        }, 4500);
    },
    // ================= РАУНД 2: ТАЙНЫЙ ГРИНЧ =================
    startRound2() {
        const wordObj = this.pickUnique(GAME_DATA.drawingWords, this.used.r2, 1)[0];
        this.secretWord = wordObj.word;
        this.drawings = {};
        this.grinchVotes = {};

        const grinch = this.playerList[Math.floor(Math.random() * this.playerList.length)];
        this.grinchId = grinch.id;

        UI.showScreen('r2-draw-screen');
        document.getElementById('r2-category').innerText = `Тема: ${wordObj.category}`;
        document.getElementById('r2-progress').innerText = `Готово рисунков: 0 из ${this.playerList.length}`;
        if (typeof Host !== 'undefined') Host.sayRandom('grinchStart', {}, 'smug', 'shoulders');

        this.playerList.forEach(p => {
            if (p.id === this.grinchId) {
                Network.sendToPlayer(p.id, { type: 'R2_DRAW_START', isGrinch: true, category: wordObj.category });
            } else {
                Network.sendToPlayer(p.id, { type: 'R2_DRAW_START', isGrinch: false, word: this.secretWord, category: wordObj.category });
            }
        });

        this.startTimer(55,
            (t) => document.getElementById('r2-timer').innerText = t,
            () => this.startGrinchVoting()
        );
    },

    receiveDrawing(peerId, imgData) {
        if (this.drawings[peerId]) return;
        Sound.pop();
        this.drawings[peerId] = imgData;
        document.getElementById('r2-progress').innerText = `Готово рисунков: ${Object.keys(this.drawings).length} из ${this.playerList.length}`;

        if (Object.keys(this.drawings).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.startGrinchVoting(), 700);
        }
    },

    startGrinchVoting() {
        Network.broadcast({ type: 'R2_FORCE_SUBMIT' });
        setTimeout(() => this.showGalleryAndVote(), 600);
    },

    showGalleryAndVote() {
        UI.showScreen('r2-vote-screen');
        const gallery = document.getElementById('r2-gallery');
        gallery.innerHTML = '';

        this.playerList.forEach(p => {
            const imgSrc = this.drawings[p.id] || '';
            const card = document.createElement('div');
            card.className = 'gallery-card';
            card.innerHTML = `
                ${imgSrc ? `<img src="${imgSrc}" class="gallery-img">` : `<div class="gallery-empty">Не успел</div>`}
                <div class="gallery-author">${Avatars.renderImg(p.avatar, 38)} <span>${p.name}</span></div>
            `;
            gallery.appendChild(card);
        });

        const candidates = this.playerList.map(p => ({ id: p.id, name: p.name, avatar: p.avatar }));
        this.playerList.forEach(p => {
            Network.sendToPlayer(p.id, { type: 'R2_VOTE', candidates: candidates, canReact: true });
        });

        this.startTimer(35,
            (t) => document.getElementById('r2-vote-timer').innerText = t,
            () => this.revealGrinchResults()
        );
    },

    receiveGrinchVote(peerId, suspectId) {
        if (this.grinchVotes[peerId]) return;
        Sound.pop();
        this.grinchVotes[peerId] = suspectId;

        if (Object.keys(this.grinchVotes).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.revealGrinchResults(), 500);
        }
    },

    revealGrinchResults() {
        Sound.fanfare();
        const voteCounts = {};
        Object.values(this.grinchVotes).forEach(id => {
            voteCounts[id] = (voteCounts[id] || 0) + 1;
        });

        let maxVotes = 0;
        let topSuspectId = null;
        for (const [id, count] of Object.entries(voteCounts)) {
            if (count > maxVotes) { maxVotes = count; topSuspectId = id; }
        }

        const grinchObj = this.players[this.grinchId];
        const caught = (topSuspectId === this.grinchId);
        document.getElementById('r2-grinch-portrait').innerHTML = Avatars.renderImg(grinchObj.avatar, 110);

        if (caught) {
            this.playerList.forEach(p => { if (p.id !== this.grinchId) p.score += 200; });
            document.getElementById('r2-result-title').innerText = `Гринч пойман! Это был ${grinchObj.name}`;
            document.getElementById('r2-result-sub').innerText = `Загаданное слово: «${this.secretWord}». Всем мирным +200 очков!`;
        } else {
            grinchObj.score += 400;
            if (grinchObj.stats) grinchObj.stats.bluffs += 2;
            document.getElementById('r2-result-title').innerText = `Гринч всех обманул! Это был ${grinchObj.name}`;
            document.getElementById('r2-result-sub').innerText = `Загаданное слово: «${this.secretWord}». Гринч забирает +400 очков!`;
        }

        UI.showScreen('r2-result-screen');
        if (typeof Host !== 'undefined') {
            const msg = caught ? `Браво! Вы поймали Гринча — это ${grinchObj.name}!` : `Вот это актёр! Гринч ${grinchObj.name} всех обвёл вокруг пальца!`;
            Host.say(msg, 'laugh', 'waist');
        }

        setTimeout(() => {
            this.showLeaderboard('Итоги 2-го раунда', () => {
                this.showRoundIntro(
                    'РАУНД 3',
                    'Новогодний Блеф',
                    'На экране появится реальный факт с пропуском. Придумайте правдоподобную ложь, чтобы запутать друзей, а потом найдите истину!',
                    '+250 за правду и +150 за каждого обманутого',
                    () => this.startRound3()
                );
            }, 'Перейти к 3-му раунду');
        }, 5500);
    },

    // ================= РАУНД 3: НОВОГОДНИЙ БЛЕФ =================
    startRound3() {
        this.bluffItems = this.pickUnique(GAME_DATA.bluffFacts, this.used.r3, 2);
        this.bluffIdx = 0;
        this.nextBluffFact();
    },

    nextBluffFact() {
        if (this.bluffIdx >= this.bluffItems.length) {
            this.showLeaderboard('Итоги 3-го раунда', () => {
                this.showRoundIntro(
                    'РАУНД 4',
                    'Новогодний Блиц',
                    '5 быстрых вопросов! Серия верных ответов даёт бонус +50, а последний 5-й вопрос приносит ДВОЙНЫЕ ОЧКИ!',
                    'До +600 очков на финальном вопросе',
                    () => this.startRound4Blitz()
                );
            }, 'Перейти к 4-му раунду');
            return;
        }

        const item = this.bluffItems[this.bluffIdx];
        this.bluffLies = {};
        this.bluffVotes = {};

        UI.showScreen('r3-bluff-write-screen');
        document.getElementById('r3-bluff-step-tv').innerText = `Секрет ${this.bluffIdx + 1} из ${this.bluffItems.length}`;
        document.getElementById('r3-bluff-question-tv').innerText = item.question;
        document.getElementById('r3-bluff-progress').innerText = `Готово версий: 0 из ${this.playerList.length}`;
        if (typeof Host !== 'undefined') Host.say(item.question.replace('___', 'пропуск'), 'normal', 'shoulders');

        Network.broadcast({ type: 'R3_BLUFF_WRITE', question: item.question });

        this.startTimer(45,
            (t) => document.getElementById('r3-bluff-timer').innerText = t,
            () => this.beginBluffVoting()
        );
    },

    receiveBluffLie(peerId, text) {
        if (this.bluffLies[peerId] !== undefined) return;
        Sound.pop();
        this.bluffLies[peerId] = text.trim() || 'мандариновые корки';
        document.getElementById('r3-bluff-progress').innerText = `Готово версий: ${Object.keys(this.bluffLies).length} из ${this.playerList.length}`;

        if (Object.keys(this.bluffLies).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.beginBluffVoting(), 700);
        }
    },

    beginBluffVoting() {
        const item = this.bluffItems[this.bluffIdx];
        this.playerList.forEach(p => {
            if (!this.bluffLies[p.id]) this.bluffLies[p.id] = 'снежки';
        });

        UI.showScreen('r3-bluff-vote-screen');
        document.getElementById('r3-bluff-vote-q').innerText = item.question;

        const allOptions = [{ id: 'TRUTH', text: item.truth }];
        Object.entries(this.bluffLies).forEach(([pid, lie]) => {
            allOptions.push({ id: pid, text: lie });
        });
        allOptions.sort(() => Math.random() - 0.5);

        const grid = document.getElementById('r3-bluff-grid');
        grid.innerHTML = '';
        allOptions.forEach(opt => {
            const card = document.createElement('div');
            card.className = 'duel-card';
            card.id = 'bluff-card-' + opt.id;
            card.innerHTML = `<div>${opt.text}</div><div class="author-chip" id="bluff-author-${opt.id}"></div>`;
            grid.appendChild(card);
        });

        this.playerList.forEach(p => {
            const choices = allOptions.filter(o => o.id !== p.id);
            Network.sendToPlayer(p.id, { type: 'R3_BLUFF_VOTE', options: choices, canReact: true });
        });

        this.startTimer(25,
            (t) => document.getElementById('r3-bluff-vote-timer').innerText = t,
            () => this.revealBluffResults()
        );
    },

    receiveBluffVote(peerId, choiceId) {
        if (this.bluffVotes[peerId] || peerId === choiceId) return;
        Sound.pop();
        this.bluffVotes[peerId] = choiceId;

        if (Object.keys(this.bluffVotes).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.revealBluffResults(), 500);
        }
    },
    revealBluffResults() {
        Sound.fanfare();
        const truthCard = document.getElementById('bluff-card-TRUTH');
        if (truthCard) truthCard.style.setProperty('background', 'linear-gradient(135deg, #059669, #064e3b)', 'important');
        const truthLabel = document.getElementById('bluff-author-TRUTH');
        if (truthLabel) truthLabel.innerHTML = '<span>НАСТОЯЩАЯ ПРАВДА (+250 за находку)</span>';

        Object.entries(this.bluffVotes).forEach(([voterId, choiceId]) => {
            if (choiceId === 'TRUTH') {
                if (this.players[voterId]) this.players[voterId].score += 250;
            } else if (this.players[choiceId]) {
                this.players[choiceId].score += 150;
                if (this.players[choiceId].stats) this.players[choiceId].stats.bluffs += 1;
            }
        });

        this.playerList.forEach(p => {
            const fooledCount = Object.values(this.bluffVotes).filter(c => c === p.id).length;
            const el = document.getElementById('bluff-author-' + p.id);
            if (el) el.innerHTML = `${Avatars.renderImg(p.avatar, 38)} <span>Блеф от ${p.name} (+${fooledCount * 150})</span>`;
        });

        setTimeout(() => {
            this.bluffIdx++;
            this.nextBluffFact();
        }, 5500);
    },

    // ================= РАУНД 4: НОВОГОДНИЙ БЛИЦ (СЕРИИ И СУПЕР-ФИНАЛ Х2) =================
    startRound4Blitz() {
        this.blitzList = this.pickUnique(GAME_DATA.blitzQuestions, this.used.r4, 5);
        this.blitzIdx = 0;
        this.blitzStreaks = {};
        this.nextBlitzQuestion();
    },

    nextBlitzQuestion() {
        if (this.blitzIdx >= this.blitzList.length) {
            this.showLeaderboard('Итоги 4-го раунда', () => {
                this.showRoundIntro(
                    'РАУНД 5',
                    'Кто из нас?',
                    'На экране появится вопрос о гостях вечеринки. Выберите в телефоне игрока, которому это подходит больше всего!',
                    '+250 очков победителю голосования',
                    () => this.startRound5Who()
                );
            }, 'Перейти к 5-му раунду');
            return;
        }

        const item = this.blitzList[this.blitzIdx];
        const isDouble = (this.blitzIdx === this.blitzList.length - 1);
        this.blitzAnswers = {};
        this.blitzStartTime = Date.now();

        UI.showScreen('r4-blitz-screen');
        document.getElementById('blitz-step-tv').innerText = isDouble
            ? `СУПЕР-ВОПРОС 5 из 5 (ДВОЙНЫЕ ОЧКИ!)`
            : `Вопрос ${this.blitzIdx + 1} из ${this.blitzList.length}`;
        document.getElementById('blitz-question-tv').innerText = item.q;
        document.getElementById('blitz-status-tv').innerText = `Ответили: 0 из ${this.playerList.length}`;

        const optsBox = document.getElementById('blitz-options-tv');
        optsBox.innerHTML = '';
        item.options.forEach((optText, idx) => {
            const card = document.createElement('div');
            card.className = 'duel-card';
            card.id = 'blitz-card-' + idx;
            card.innerHTML = `<div>${optText}</div><div class="author-chip" id="blitz-who-${idx}"></div>`;
            optsBox.appendChild(card);
        });

        Network.broadcast({
            type: 'R4_BLITZ_Q',
            step: isDouble ? 'СУПЕР-ВОПРОС Х2!' : `Вопрос ${this.blitzIdx + 1} из ${this.blitzList.length}`,
            q: item.q,
            options: item.options
        });

        this.startTimer(15,
            (t) => document.getElementById('blitz-timer').innerText = t,
            () => this.revealBlitzAnswer()
        );
    },

    receiveBlitzAnswer(peerId, optionIdx) {
        if (this.blitzAnswers[peerId] !== undefined) return;
        Sound.pop();
        const elapsedSec = (Date.now() - this.blitzStartTime) / 1000;
        this.blitzAnswers[peerId] = { idx: optionIdx, time: elapsedSec };
        document.getElementById('blitz-status-tv').innerText = `Ответили: ${Object.keys(this.blitzAnswers).length} из ${this.playerList.length}`;

        if (Object.keys(this.blitzAnswers).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.revealBlitzAnswer(), 500);
        }
    },

    revealBlitzAnswer() {
        Sound.fanfare();
        const item = this.blitzList[this.blitzIdx];
        const mult = (this.blitzIdx === this.blitzList.length - 1) ? 2 : 1;
        const correctCard = document.getElementById('blitz-card-' + item.correct);
        if (correctCard) correctCard.style.setProperty('background', 'linear-gradient(135deg, #059669, #064e3b)', 'important');

        this.playerList.forEach(p => {
            const ans = this.blitzAnswers[p.id];
            if (!ans) {
                this.blitzStreaks[p.id] = 0;
                return;
            }
            const whoEl = document.getElementById('blitz-who-' + ans.idx);
            if (ans.idx === item.correct) {
                this.blitzStreaks[p.id] = (this.blitzStreaks[p.id] || 0) + 1;
                const streakBonus = this.blitzStreaks[p.id] >= 2 ? (this.blitzStreaks[p.id] - 1) * 50 : 0;
                const speedBonus = Math.max(0, Math.round((15 - ans.time) * 10));
                const pts = (150 + speedBonus + streakBonus) * mult;
                p.score += pts;
                if (p.stats) p.stats.speed += 1;
                const streakTag = this.blitzStreaks[p.id] >= 2 ? ` | Серия x${this.blitzStreaks[p.id]}` : '';
                if (whoEl) whoEl.innerHTML += `${Avatars.renderImg(p.avatar, 32)} <span>${p.name} (+${pts}${streakTag})</span> `;
            } else {
                this.blitzStreaks[p.id] = 0;
                if (whoEl) whoEl.innerHTML += `${Avatars.renderImg(p.avatar, 32)} <span>${p.name}</span> `;
            }
        });

        setTimeout(() => {
            this.blitzIdx++;
            this.nextBlitzQuestion();
        }, 4200);
    },

        // ================= РАУНД 5: КТО ИЗ НАС? =================
    startRound5Who() {
        this.whoList = this.pickUnique(GAME_DATA.whoOfUsQuestions, this.used.r5, 3);
        this.whoIdx = 0;
        this.nextWhoQuestion();
    },

    nextWhoQuestion() {
        if (this.whoIdx >= this.whoList.length) {
            this.showLeaderboard('Итоги 5-го раунда', () => {
                this.showRoundIntro(
                    'РАУНД 6 — ЖИВОЙ ЭФИР',
                    'Новогодний Крокодил',
                    'Один игрок получает тайное задание на телефон и показывает его жестами всей комнате! Угадывайте вслух!',
                    '+250 актёру и +300 тому, кто угадает первым',
                    () => this.startCrocodile()
                );
            }, 'Перейти к Крокодилу');
            return;
        }

        const qText = this.whoList[this.whoIdx];
        this.whoVotes = {};

        UI.showScreen('who-screen');
        document.getElementById('who-step-tv').innerText = `Вопрос ${this.whoIdx + 1} из ${this.whoList.length}`;
        document.getElementById('who-question-tv').innerText = qText;
        document.getElementById('who-status-tv').innerText = `Проголосовало: 0 из ${this.playerList.length}`;
        if (typeof Host !== 'undefined') Host.say(qText, 'smug', 'shoulders');

        const grid = document.getElementById('who-players-grid');
        grid.innerHTML = '';
        this.playerList.forEach(p => {
            const card = document.createElement('div');
            card.className = 'duel-card';
            card.id = 'who-card-' + p.id;
            if (p.theme) {
                card.style.setProperty('background', p.theme.grad, 'important');
                card.style.setProperty('border-color', p.theme.border, 'important');
            }
            card.innerHTML = `
                ${Avatars.renderImg(p.avatar, 64)}
                <div style="margin-top:8px;">${p.name}</div>
                <div class="author-chip" id="who-votes-${p.id}" style="color:#fde68a;"></div>
            `;
            grid.appendChild(card);
        });

        const candidates = this.playerList.map(p => ({ id: p.id, name: p.name, avatar: p.avatar }));
        Network.broadcast({
            type: 'WHO_VOTE',
            step: `Вопрос ${this.whoIdx + 1} из ${this.whoList.length}`,
            question: qText,
            candidates: candidates
        });

        this.startTimer(25,
            (t) => document.getElementById('who-timer').innerText = t,
            () => this.revealWhoResults()
        );
    },

    receiveWhoVote(peerId, targetId) {
        if (this.whoVotes[peerId]) return;
        Sound.pop();
        this.whoVotes[peerId] = targetId;
        document.getElementById('who-status-tv').innerText = `Проголосовало: ${Object.keys(this.whoVotes).length} из ${this.playerList.length}`;

        if (Object.keys(this.whoVotes).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.revealWhoResults(), 500);
        }
    },

    revealWhoResults() {
        Sound.fanfare();
        const counts = {};
        Object.values(this.whoVotes).forEach(id => { counts[id] = (counts[id] || 0) + 1; });

        let maxVotes = 0;
        Object.values(counts).forEach(c => { if (c > maxVotes) maxVotes = c; });

        this.playerList.forEach(p => {
            const v = counts[p.id] || 0;
            const isWinner = (v > 0 && v === maxVotes);
            if (isWinner) {
                p.score += 250;
                const card = document.getElementById('who-card-' + p.id);
                if (card) card.style.setProperty('border', '4px solid #fef08a', 'important');
            }
            const label = document.getElementById('who-votes-' + p.id);
            if (label) label.innerText = isWinner ? `Голосов: ${v} (+250!)` : `Голосов: ${v}`;
        });

        setTimeout(() => {
            this.whoIdx++;
            this.nextWhoQuestion();
        }, 4500);
    },
    // ================= РАУНД 6: ЖИВОЙ КРОКОДИЛ =================
    startCrocodile() {
        const humans = this.playerList.filter(p => !p.id.startsWith('bot_'));
        const pool = humans.length > 0 ? humans : this.playerList;
        // Каждый игрок в комнате выходит по 1 разу (максимум 8 выходов)
        const turns = Math.min(8, pool.length);
        this.crocQueue = [...pool].sort(() => Math.random() - 0.5).slice(0, turns);
        this.crocIdx = 0;
        this.nextCrocTurn();
    },

    nextCrocTurn() {
        if (this.crocIdx >= this.crocQueue.length) {
            this.showLeaderboard('Итоги Крокодила', () => {
                this.showRoundIntro(
                    'ФИНАЛ — БИТВА МЕМОВ',
                    'Ставки ва-банк и Мемы',
                    'Сначала сделайте тайную ставку из своих очков, а затем придумайте лучшую подпись к мему!',
                    'Удвоение ставки + 300 очков за голос',
                    () => this.startFinalBets()
                );
            }, 'Перейти к Финалу');
            return;
        }

        clearInterval(this.timer);
        Network.broadcast({ type: 'TIMER_STOP' });

        const actor = this.crocQueue[this.crocIdx];
        this.crocWord = this.pickUnique(GAME_DATA.crocodilePrompts, this.used.croc, 1)[0];
        this.crocDone = false;
        this.crocShowing = false;

        UI.showScreen('croc-screen');
        document.getElementById('croc-timer').innerText = 'ждём выхода';
        document.getElementById('croc-step-tv').innerText = `Выход ${this.crocIdx + 1} из ${this.crocQueue.length}`;
        document.getElementById('croc-actor-avatar').innerHTML = Avatars.renderImg(actor.avatar, 110);
        document.getElementById('croc-actor-name').innerText = `${actor.name} выходит в центр!`;
        document.getElementById('croc-status-tv').innerText = 'Когда будете готовы — нажмите «Начать показ» на телефоне';
        if (typeof Host !== 'undefined') Host.sayRandom('crocStart', { name: actor.name }, 'cheers', 'waist');

        Network.broadcast({ type: 'WAIT', msg: `${actor.name} выходит в центр комнаты — приготовьтесь угадывать!` });
        const guessers = this.playerList.filter(p => p.id !== actor.id).map(p => ({ id: p.id, name: p.name, avatar: p.avatar }));
        Network.sendToPlayer(actor.id, { type: 'CROC_ACTOR', word: this.crocWord, players: guessers });
    },

    rerollCrocWord(peerId) {
        const actor = this.crocQueue[this.crocIdx];
        if (!actor || actor.id !== peerId || this.crocShowing) return;
        this.crocWord = this.pickUnique(GAME_DATA.crocodilePrompts, this.used.croc, 1)[0];
        Sound.pop();
        Network.sendToPlayer(actor.id, { type: 'CROC_WORD_UPDATED', word: this.crocWord });
    },

    beginCrocShow() {
        if (this.crocShowing || this.crocDone) return;
        this.crocShowing = true;
        Sound.fanfare();
        const actor = this.crocQueue[this.crocIdx];
        document.getElementById('croc-actor-name').innerText = `${actor.name} показывает!`;
        document.getElementById('croc-status-tv').innerText = 'Время пошло! Угадывайте вслух!';

        this.startTimer(60,
            (t) => document.getElementById('croc-timer').innerText = `${t} сек`,
            () => this.finishCrocTurn(null)
        );
    },

    finishCrocTurn(winnerId) {
        if (this.crocDone) return;
        this.crocDone = true;
        clearInterval(this.timer);
        Network.broadcast({ type: 'TIMER_STOP' });

        const actor = this.crocQueue[this.crocIdx];
        const winner = winnerId ? this.players[winnerId] : null;
        if (winner) {
            Sound.fanfare();
            actor.score += 250;
            winner.score += 300;
            document.getElementById('croc-status-tv').innerText = `Угадал ${winner.name}! (+300, актёру +250). Было загадано: «${this.crocWord}»`;
        } else {
            document.getElementById('croc-status-tv').innerText = `Время вышло! Было загадано: «${this.crocWord}»`;
        }

        Network.broadcast({ type: 'WAIT', msg: 'Смотрите результат на экране ТВ!' });
        setTimeout(() => {
            this.crocIdx++;
            this.nextCrocTurn();
        }, 4500);
    },

    skipCrocRound() {
        clearInterval(this.timer);
        Network.broadcast({ type: 'TIMER_STOP' });
        this.crocDone = true;
        this.crocIdx = this.crocQueue.length;
        this.nextCrocTurn();
    },

    startFinalBets() {
        this.finalBets = {};
        UI.showScreen('r1-write-screen');
        document.getElementById('r1-step-tv').innerText = 'ПЕРЕД ФИНАЛОМ';
        document.getElementById('r1-question-tv').innerText = 'Сделайте тайную ставку ва-банк! Если за ваш мем проголосуют — ставка удвоится, если 0 голосов — сгорит!';
        document.getElementById('r1-progress').innerText = `Сделали ставку: 0 из ${this.playerList.length}`;
        if (typeof Host !== 'undefined') Host.sayRandom('betsStart', {}, 'smug', 'waist');

        this.playerList.forEach(p => {
            if (p.id.startsWith('bot_')) {
                this.finalBets[p.id] = Math.round(Math.max(0, p.score) * 0.5);
            } else {
                Network.sendToPlayer(p.id, { type: 'MAKE_BET', score: p.score });
            }
        });
        document.getElementById('r1-progress').innerText = `Сделали ставку: ${Object.keys(this.finalBets).length} из ${this.playerList.length}`;

        this.startTimer(20,
            (t) => document.getElementById('r1-timer').innerText = t,
            () => this.startRound5()
        );
    },
    receiveFinalBet(peerId, amount) {
        if (this.finalBets[peerId] !== undefined) return;
        const p = this.players[peerId];
        if (!p) return;
        const safeBet = Math.max(0, Math.min(p.score, Number(amount) || 0));
        this.finalBets[peerId] = safeBet;
        Sound.pop();
        document.getElementById('r1-progress').innerText = `Сделали ставку: ${Object.keys(this.finalBets).length} из ${this.playerList.length}`;
        if (Object.keys(this.finalBets).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.startRound5(), 600);
        }
    },

    // ================= РАУНД 5: ФИНАЛ (БИТВА МЕМОВ) =================
    startRound5() {
        this.memeCaptions = {};
        this.memeVotes = {};
        this.pickRandomMeme();

        UI.showScreen('r5-write-screen');
        document.getElementById('r5-progress').innerText = `Готово подписей: 0 из ${this.playerList.length}`;
        Network.broadcast({ type: 'R5_WRITE' });

        this.startTimer(45,
            (t) => document.getElementById('r5-timer').innerText = t,
            () => this.startMemeVoting()
        );
    },

    pickRandomMeme() {
        if (typeof Memes === 'undefined') return;
        const m = this.pickUnique(Memes.list, this.used.memes, 1)[0];
        const url = Memes.getDataUrl(m.id);
        document.getElementById('r5-img-write').src = url;
        document.getElementById('r5-img-vote').src = url;
        document.getElementById('r5-meme-era').innerText = m.title;
    },

    useGrinchDrawing() {
        const grinchImg = this.drawings[this.grinchId] || Object.values(this.drawings)[0] || '';
        if (!grinchImg) return;
        document.getElementById('r5-img-write').src = grinchImg;
        document.getElementById('r5-img-vote').src = grinchImg;
        document.getElementById('r5-meme-era').innerText = 'Шедевр Тайного Гринча из 2-го раунда';
    },

    receiveMemeCaption(peerId, text) {
        if (this.memeCaptions[peerId] !== undefined) return;
        Sound.pop();
        this.memeCaptions[peerId] = text.trim() || 'Когда увидел счёт за подарки...';
        document.getElementById('r5-progress').innerText = `Готово подписей: ${Object.keys(this.memeCaptions).length} из ${this.playerList.length}`;

        if (Object.keys(this.memeCaptions).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.startMemeVoting(), 700);
        }
    },

    startMemeVoting() {
        this.playerList.forEach(p => {
            if (!this.memeCaptions[p.id]) this.memeCaptions[p.id] = 'Я художник, я так вижу!';
        });

        UI.showScreen('r5-vote-screen');
        const list = document.getElementById('r5-captions-list');
        list.innerHTML = '';

        const entries = Object.entries(this.memeCaptions).map(([id, text]) => ({ id, text }));
        entries.sort(() => Math.random() - 0.5);

        entries.forEach((item) => {
            const card = document.createElement('div');
            card.className = 'meme-card';
            card.innerHTML = `<div>«${item.text}»</div><div class="author-chip" id="meme-author-${item.id}"></div>`;
            list.appendChild(card);
        });

        this.playerList.forEach(p => {
            const options = entries.filter(e => e.id !== p.id);
            Network.sendToPlayer(p.id, { type: 'R5_VOTE', options: options, canReact: true });
        });

        this.startTimer(25,
            (t) => document.getElementById('r5-vote-timer').innerText = t,
            () => this.revealMemeResults()
        );
    },

    receiveMemeVote(peerId, authorId) {
        if (this.memeVotes[peerId] || peerId === authorId) return;
        Sound.pop();
        this.memeVotes[peerId] = authorId;

        if (Object.keys(this.memeVotes).length >= this.playerList.length) {
            clearInterval(this.timer);
            setTimeout(() => this.revealMemeResults(), 500);
        }
    },

    revealMemeResults() {
        Sound.fanfare();
        const counts = {};
        Object.values(this.memeVotes).forEach(id => { counts[id] = (counts[id] || 0) + 1; });

        this.playerList.forEach(p => {
            const votes = counts[p.id] || 0;
            const bet = (this.finalBets && this.finalBets[p.id]) || 0;
            const betDelta = votes > 0 ? bet : -bet;
            const pts = votes * 300 + betDelta;
            p.score = Math.max(0, p.score + pts);
            if (p.stats) p.stats.memes += votes;
            const betTag = bet > 0 ? (votes > 0 ? ` | Ставка +${bet}` : ` | Ставка -${bet}`) : '';
            const authorEl = document.getElementById('meme-author-' + p.id);
            if (authorEl) authorEl.innerHTML = `${Avatars.renderImg(p.avatar, 40)} <span>${p.name} (${pts >= 0 ? '+' : ''}${pts}${betTag})</span>`;
        });

        setTimeout(() => {
            this.showLeaderboard('Финальные результаты праздника', () => this.start(this.players), 'Сыграть ещё раз (новые вопросы)', true);
        }, 5500);
    },

    getPlayerTitle(p, rankIdx) {
        if (rankIdx === 0) return 'Главный чемпион вечеринки';
        const st = p.stats || { jokes: 0, bluffs: 0, speed: 0, memes: 0 };
        if (st.bluffs >= 2) return 'Мастер новогоднего блефа';
        if (st.speed >= 3) return 'Молниеносный интеллект';
        if (st.memes >= 1) return 'Король мемов';
        if (st.jokes >= 1) return 'Душа компании';
        return 'Почётный гость праздника';
    },

    showLeaderboard(title, nextCallback, btnLabel, isFinal = false) {
        Sound.fanfare();
        if (isFinal) {
            Sound.playBoard('drumroll');
            if (typeof Decor !== 'undefined') Decor.launchConfetti(95);
        }
        UI.showScreen('leaderboard-screen');
        document.getElementById('lb-title').innerText = title;
        const list = document.getElementById('lb-list');
        list.innerHTML = '';

        const sorted = [...this.playerList].sort((a, b) => b.score - a.score);
        if (typeof Host !== 'undefined') {
            if (isFinal && sorted[0]) Host.sayRandom('winner', { name: sorted[0].name }, 'cheers', 'waist');
            else Host.setFraming('waist', 'cheers');
        }

        sorted.forEach((p, idx) => {
            const place = `${idx + 1} место`;
            const badge = isFinal ? `<div style="font-size:0.85rem; color:#fde68a; font-weight:800;">${this.getPlayerTitle(p, idx)}</div>` : '';
            const row = document.createElement('div');
            row.className = 'lb-row';
            if (p.theme) {
                row.style.setProperty('background', p.theme.grad, 'important');
                row.style.setProperty('border-color', p.theme.border, 'important');
            }
            row.innerHTML = `<div class="lb-left"><span style="color:#fde68a; font-size:1.1rem;">${place}</span>${Avatars.renderImg(p.avatar, 48)}<div style="text-align:left;"><div>${p.name}</div>${badge}</div></div><span>${p.score} очков</span>`;
            list.appendChild(row);
        });

        Network.broadcast({ type: 'WAIT', msg: 'Смотрите таблицу лидеров на экране' });

        const nextBtn = document.getElementById('lb-next-btn');
        nextBtn.innerText = btnLabel || 'Далее';
        nextBtn.onclick = nextCallback ? nextCallback : () => location.reload();
    }
};
