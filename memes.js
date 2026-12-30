const Memes = {
    list: [
        { id: 'drake', title: 'Выбор Дрейка (2015)', top: 'ОЛИВЬЕ 31 ДЕКАБРЯ / ОЛИВЬЕ 3 ЯНВАРЯ' },
        { id: 'woman_cat', title: 'Женщина орёт на кота (2019)', top: 'КТО СЪЕЛ ВЕСЬ ХОЛОДЕЦ?!' },
        { id: 'natasha', title: 'Наташ, мы всё уронили (2020)', top: 'НАТАШ, ВСТАВАЙ, МЫ ЁЛКУ УРОНИЛИ!' },
        { id: 'chillguy', title: 'Чиловый парень (2024)', top: 'ПРОСТО ЧИЛОВЫЙ ПАРЕНЬ 1 ЯНВАРЯ' },
        { id: 'harold', title: 'Гарольд, скрывающий боль (2014)', top: 'КОГДА УЛЫБАЕШЬСЯ ПОСЛЕ ТРЕТЬЕГО ТОСТА' },
        { id: 'this_is_fine', title: 'Всё хорошо (2016)', top: 'ГИРЛЯНДА ИСКРИТ, НО ВСЁ ХОРОШО' },
        { id: 'stonks', title: 'Стонкс / Инвестор (2019)', top: 'ПОДАРИЛ НОСКИ — ПОЛУЧИЛ АЙФОН' },
        { id: 'zhdun', title: 'Ждун (2017)', top: 'ЖДУ БОЙ КУРАНТОВ С 18:00' },
        { id: 'medved', title: 'Превед, Медвед! (2006)', top: 'ПРЕВЕД, ДЕД МОРОЗ!' },
        { id: 'nichosi', title: 'Ничоси! (2015)', top: 'НИЧОСИ СКОЛЬКО ПОДАРКОВ!' },
        { id: 'keanu', title: 'Грустный Киану (2010)', top: 'КОГДА ГОСТИ УШЛИ, А ПОСУДА ОСТАЛАСЬ' },
        { id: 'doge', title: 'Доге / Сиба-ину (2013)', top: 'ТАКОЙ ПРАЗДНИК. МНОГО МАНДАРИН.' }
    ],

    getRandomMeme() {
        return this.list[Math.floor(Math.random() * this.list.length)];
    },

    getDataUrl(memeId) {
        const m = this.list.find(x => x.id === memeId) || this.list[0];
        const ns = 'http://' + 'www.w3.org/2000/svg';

        const defs = `
            <defs>
                <linearGradient id="skinWarm" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffedd5"/><stop offset="65%" stop-color="#fdba74"/><stop offset="100%" stop-color="#c2410c"/></linearGradient>
                <linearGradient id="skinDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b45309"/><stop offset="65%" stop-color="#78350f"/><stop offset="100%" stop-color="#451a03"/></linearGradient>
                <linearGradient id="jacketOrange" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fb923c"/><stop offset="50%" stop-color="#ea580c"/><stop offset="100%" stop-color="#9a3412"/></linearGradient>
                <linearGradient id="suitDark" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="55%" stop-color="#0f172a"/><stop offset="100%" stop-color="#020617"/></linearGradient>
                <linearGradient id="furGinger" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fdba74"/><stop offset="50%" stop-color="#f97316"/><stop offset="100%" stop-color="#9a3412"/></linearGradient>
                <linearGradient id="furGrey" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="55%" stop-color="#64748b"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>
                <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#b45309"/><stop offset="50%" stop-color="#78350f"/><stop offset="100%" stop-color="#451a03"/></linearGradient>
                <radialGradient id="studioSpot" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.35"/><stop offset="100%" stop-color="#000000" stop-opacity="0.25"/></radialGradient>
                <filter id="dropSh"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#000000" flood-opacity="0.45"/></filter>
            </defs>`;

        let scene = '';

        if (m.id === 'drake') {
            scene = `
                <rect x="0" y="55" width="400" height="145" fill="#fed7aa"/><rect x="0" y="55" width="400" height="145" fill="url(#studioSpot)"/>
                <rect x="0" y="200" width="400" height="145" fill="#bbf7d0"/><rect x="0" y="200" width="400" height="145" fill="url(#studioSpot)"/>
                <line x1="0" y1="200" x2="400" y2="200" stroke="#0f172a" stroke-width="4"/>
                <!-- Верхняя панель: пуховик со складками, тень, ладонь "стоп" -->
                <g filter="url(#dropSh)">
                    <path d="M18 200 C18 140 152 140 152 200 Z" fill="url(#jacketOrange)" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M55 152 Q85 170 115 152 M40 175 Q85 188 130 175" fill="none" stroke="#9a3412" stroke-width="2.5"/>
                    <ellipse cx="95" cy="120" rx="28" ry="32" fill="url(#skinDark)" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M68 112 Q95 88 122 112 C122 96 68 96 68 112 Z" fill="#0f172a"/>
                    <path d="M68 128 Q95 154 122 128 L120 144 Q95 162 70 144 Z" fill="#1e293b"/>
                    <path d="M74 114 L88 120 M114 114 L100 120" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
                    <path d="M84 134 Q95 129 106 134" fill="none" stroke="#451a03" stroke-width="2.5"/>
                    <!-- Рука в перспективе -->
                    <path d="M126 168 L164 126 L186 144 L148 188 Z" fill="url(#jacketOrange)" stroke="#0f172a" stroke-width="2.5"/>
                    <ellipse cx="176" cy="132" rx="14" ry="18" transform="rotate(-25 176 132)" fill="url(#skinDark)" stroke="#0f172a" stroke-width="2.5"/>
                </g>
                <text x="292" y="138" text-anchor="middle" fill="#9a3412" font-family="Rubik,sans-serif" font-weight="900" font-size="28">НЕ-А</text>
                <!-- Нижняя панель: улыбка с бликом зубов и указующий палец -->
                <g filter="url(#dropSh)">
                    <path d="M18 345 C18 285 152 285 152 345 Z" fill="url(#jacketOrange)" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M55 297 Q85 315 115 297" fill="none" stroke="#9a3412" stroke-width="2.5"/>
                    <ellipse cx="86" cy="264" rx="28" ry="32" fill="url(#skinDark)" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M59 256 Q86 232 113 256 C113 240 59 240 59 256 Z" fill="#0f172a"/>
                    <path d="M59 272 Q86 298 113 272 L111 288 Q86 306 61 288 Z" fill="#1e293b"/>
                    <circle cx="78" cy="259" r="3.5" fill="#0f172a"/><circle cx="98" cy="259" r="3.5" fill="#0f172a"/>
                    <circle cx="77" cy="258" r="1.2" fill="#fff"/><circle cx="97" cy="258" r="1.2" fill="#fff"/>
                    <path d="M75 273 Q88 286 101 273 Z" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                    <path d="M126 294 L194 282 L194 295 L126 308 Z" fill="url(#skinDark)" stroke="#0f172a" stroke-width="2.5"/>
                </g>
                <text x="295" y="284" text-anchor="middle" fill="#166534" font-family="Rubik,sans-serif" font-weight="900" font-size="25">ВОТ ЭТО ДА!</text>`;
        } else if (m.id === 'woman_cat') {
            scene = `
                <rect x="0" y="55" width="200" height="290" fill="#ffe4e6"/>
                <rect x="200" y="55" width="200" height="290" fill="#e0f2fe"/>
                <line x1="200" y1="55" x2="200" y2="345" stroke="#0f172a" stroke-width="4"/>
                <!-- Слева: подруга на фоне + кричащая блондинка с прядями и тенями -->
                <g opacity="0.85">
                    <circle cx="48" cy="185" r="24" fill="#78350f"/>
                    <ellipse cx="48" cy="192" rx="18" ry="22" fill="url(#skinWarm)"/>
                    <path d="M18 345 L28 245 L72 245 L80 345 Z" fill="#475569"/>
                </g>
                <g filter="url(#dropSh)">
                    <path d="M55 345 L68 242 L162 242 L175 345 Z" fill="#0f172a"/>
                    <path d="M62 145 Q112 108 162 145 L176 260 L50 260 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M72 150 Q65 205 60 250 M152 150 Q160 205 166 250" stroke="#ca8a04" stroke-width="2.5"/>
                    <ellipse cx="112" cy="185" rx="30" ry="37" fill="url(#skinWarm)" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M90 168 L105 175 M134 168 L119 175" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="98" cy="178" r="3.5" fill="#0f172a"/><circle cx="126" cy="178" r="3.5" fill="#0f172a"/>
                    <ellipse cx="112" cy="205" rx="11" ry="15" fill="#881337" stroke="#0f172a" stroke-width="2"/>
                    <path d="M98 196 Q112 190 126 196" fill="none" stroke="#be123c" stroke-width="2.5"/>
                    <path d="M142 272 L188 232 L198 245 L155 288 Z" fill="url(#skinWarm)" stroke="#0f172a" stroke-width="2.5"/>
                </g>
                <!-- Справа: белый кот за столом, фужер, тарелка с оливье -->
                <g filter="url(#dropSh)">
                    <path d="M248 275 L264 185 L346 185 L362 275 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5"/>
                    <polygon points="260,196 254,142 288,174" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5"/>
                    <polygon points="264,188 260,154 282,175" fill="#fda4af"/>
                    <polygon points="350,196 356,142 322,174" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5"/>
                    <polygon points="346,188 350,154 328,175" fill="#fda4af"/>
                    <ellipse cx="305" cy="195" rx="45" ry="36" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                    <ellipse cx="305" cy="202" rx="40" ry="26" fill="#f1f5f9"/>
                    <path d="M276 186 L295 190 M334 186 L315 190" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
                    <ellipse cx="286" cy="191" rx="6" ry="3.5" fill="#facc15"/><ellipse cx="324" cy="191" rx="6" ry="3.5" fill="#facc15"/>
                    <polygon points="300,200 310,200 305,206" fill="#fb7185"/>
                    <path d="M290 214 Q305 207 320 214" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                </g>
                <rect x="202" y="274" width="198" height="71" fill="#e2e8f0" stroke="#0f172a" stroke-width="3"/>
                <!-- Тарелка с детальным салатом и бокал -->
                <ellipse cx="305" cy="296" rx="58" ry="18" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
                <circle cx="288" cy="291" r="7" fill="#22c55e"/><circle cx="304" cy="289" r="8" fill="#16a34a"/>
                <circle cx="320" cy="292" r="7" fill="#ef4444"/><circle cx="296" cy="296" r="5" fill="#facc15"/>
                <path d="M225 250 L242 250 L238 272 L229 272 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
                <line x1="233.5" y1="272" x2="233.5" y2="288" stroke="#0284c7" stroke-width="2.5"/>`;
        } else if (m.id === 'natasha') {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#f1f5f9"/>
                <rect x="0" y="55" width="400" height="290" fill="url(#studioSpot)"/>
                <!-- Кот 1 (слева, серый полосатый с розовыми ушками и бликами в глазах) -->
                <g transform="translate(80, 235)" filter="url(#dropSh)">
                    <path d="M-56 110 C-56 18 56 18 56 110 Z" fill="url(#furGrey)" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="-48,25 -42,-48 -8,6" fill="url(#furGrey)" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="-40,18 -36,-32 -14,4" fill="#fda4af"/>
                    <polygon points="48,25 42,-48 8,6" fill="url(#furGrey)" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="40,18 36,-32 14,4" fill="#fda4af"/>
                    <ellipse cx="0" cy="35" rx="52" ry="44" fill="url(#furGrey)" stroke="#0f172a" stroke-width="3"/>
                    <path d="M-12 -5 V8 M0 -8 V10 M12 -5 V8" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
                    <circle cx="-20" cy="26" r="12" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="20" cy="26" r="12" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="-20" cy="26" r="7" fill="#0f172a"/><circle cx="20" cy="26" r="7" fill="#0f172a"/>
                    <circle cx="-23" cy="23" r="2.5" fill="#fff"/><circle cx="17" cy="23" r="2.5" fill="#fff"/>
                    <polygon points="-6,42 6,42 0,49" fill="#fb7185"/>
                </g>
                <!-- Кот 2 (справа, чёрный с изумрудными глазами) -->
                <g transform="translate(320, 240)" filter="url(#dropSh)">
                    <path d="M-56 105 C-56 18 56 18 56 105 Z" fill="url(#suitDark)" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="-48,25 -42,-48 -8,6" fill="url(#suitDark)" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="-38,18 -35,-30 -15,4" fill="#fb7185"/>
                    <polygon points="48,25 42,-48 8,6" fill="url(#suitDark)" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="38,18 35,-30 15,4" fill="#fb7185"/>
                    <ellipse cx="0" cy="35" rx="52" ry="44" fill="url(#suitDark)" stroke="#0f172a" stroke-width="3"/>
                    <circle cx="-20" cy="26" r="12" fill="#10b981" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="20" cy="26" r="12" fill="#10b981" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="-20" cy="26" r="7" fill="#0f172a"/><circle cx="20" cy="26" r="7" fill="#0f172a"/>
                    <circle cx="-23" cy="23" r="2.5" fill="#fff"/><circle cx="17" cy="23" r="2.5" fill="#fff"/>
                    <polygon points="-6,42 6,42 0,49" fill="#fb7185"/>
                </g>
                <!-- Кот 3 (центральный рыжий с белой грудкой и длинными усами) -->
                <g transform="translate(200, 218)" filter="url(#dropSh)">
                    <path d="M-66 127 C-66 25 66 25 66 127 Z" fill="url(#furGinger)" stroke="#0f172a" stroke-width="3.5"/>
                    <ellipse cx="0" cy="105" rx="32" ry="26" fill="#fff7ed"/>
                    <polygon points="-56,22 -48,-56 -10,2" fill="url(#furGinger)" stroke="#0f172a" stroke-width="3.5"/>
                    <polygon points="-46,14 -41,-38 -17,0" fill="#fda4af"/>
                    <polygon points="56,22 48,-56 10,2" fill="url(#furGinger)" stroke="#0f172a" stroke-width="3.5"/>
                    <polygon points="46,14 41,-38 17,0" fill="#fda4af"/>
                    <ellipse cx="0" cy="36" rx="60" ry="50" fill="url(#furGinger)" stroke="#0f172a" stroke-width="3.5"/>
                    <path d="M-14 -8 V8 M0 -12 V10 M14 -8 V8" stroke="#9a3412" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="-22" cy="26" r="14" fill="#fef08a" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="22" cy="26" r="14" fill="#fef08a" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="-22" cy="26" r="8" fill="#0f172a"/><circle cx="22" cy="26" r="8" fill="#0f172a"/>
                    <circle cx="-25" cy="22" r="3" fill="#fff"/><circle cx="19" cy="22" r="3" fill="#fff"/>
                    <polygon points="-7,45 7,45 0,53" fill="#f43f5e"/>
                    <path d="M-55 46 L-88 38 M-55 54 L-88 58 M55 46 L88 38 M55 54 L88 58" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
                </g>`;
        } else if (m.id === 'chillguy') {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#a7f3d0"/>
                <rect x="0" y="55" width="400" height="290" fill="url(#studioSpot)"/>
                <rect x="0" y="295" width="400" height="50" fill="#34d399"/>
                <g filter="url(#dropSh)">
                    <!-- Джинсы со складками и подворотами -->
                    <rect x="164" y="242" width="25" height="72" rx="6" fill="#2563eb" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="202" y="242" width="25" height="72" rx="6" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="163" y="306" width="27" height="8" rx="2" fill="#93c5fd" stroke="#0f172a" stroke-width="2"/>
                    <rect x="201" y="306" width="27" height="8" rx="2" fill="#93c5fd" stroke="#0f172a" stroke-width="2"/>
                    <!-- Красные кеды с белым носком и подошвой -->
                    <path d="M161 314 L198 314 Q206 314 206 326 L160 326 Z" fill="#ef4444" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="160" y="322" width="46" height="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                    <path d="M200 314 L236 314 Q244 314 244 326 L199 326 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="199" y="322" width="45" height="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
                    <!-- Серый вязаный свитер с воротником и рукой в кармане -->
                    <path d="M150 164 C150 142 240 142 240 164 L247 250 L146 250 Z" fill="url(#furGrey)" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M174 148 Q195 162 216 148" fill="none" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
                    <path d="M168 174 L154 214 L184 224" fill="none" stroke="#0f172a" stroke-width="3.5" stroke-linecap="round"/>
                    <!-- Вытянутая голова пса с тенью, ухом и спокойной ухмылкой -->
                    <path d="M172 150 L172 104 C172 86 212 86 220 104 L260 115 C268 117 268 135 256 137 L218 140 L215 153 Z" fill="url(#skinDark)" stroke="#0f172a" stroke-width="2.5"/>
                    <ellipse cx="182" cy="116" rx="10" ry="19" fill="#451a03" stroke="#0f172a" stroke-width="2.5"/>
                    <circle cx="263" cy="122" r="5.5" fill="#0f172a"/>
                    <circle cx="261" cy="120" r="1.5" fill="#ffffff"/>
                    <ellipse cx="215" cy="111" rx="5.5" ry="3.5" fill="#0f172a"/>
                    <path d="M210 131 Q226 137 238 130" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
                </g>`;
        } else if (m.id === 'harold') {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#bae6fd"/>
                <rect x="0" y="55" width="400" height="290" fill="url(#studioSpot)"/>
                <g filter="url(#dropSh)">
                    <!-- Голубая рубашка с воротником и тенями -->
                    <path d="M82 345 C82 262 318 262 318 345 Z" fill="#0284c7" stroke="#0f172a" stroke-width="2.5"/>
                    <polygon points="172,272 200,312 228,272" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="200" cy="322" r="3.5" fill="#cbd5e1"/>
                    <!-- Седые волосы с прядями -->
                    <path d="M130 175 C130 108 270 108 270 175 L274 206 L126 206 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M148 135 Q200 122 252 135" fill="none" stroke="#94a3b8" stroke-width="2.5"/>
                    <!-- Лицо с морщинами, мешками под глазами и усами -->
                    <ellipse cx="200" cy="195" rx="58" ry="68" fill="url(#skinWarm)" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M170 148 Q200 144 230 148 M175 156 Q200 153 225 156" fill="none" stroke="#c2410c" stroke-width="1.8" opacity="0.65"/>
                    <path d="M155 174 L186 163 M245 174 L214 163" stroke="#64748b" stroke-width="4.5" stroke-linecap="round"/>
                    <circle cx="176" cy="182" r="5.5" fill="#0f172a"/><circle cx="224" cy="182" r="5.5" fill="#0f172a"/>
                    <circle cx="174.5" cy="180.5" r="1.8" fill="#ffffff"/><circle cx="222.5" cy="180.5" r="1.8" fill="#ffffff"/>
                    <path d="M166 191 Q176 196 186 191 M214 191 Q224 196 234 191" fill="none" stroke="#c2410c" stroke-width="1.8" opacity="0.7"/>
                    <path d="M162 218 Q200 204 238 218" fill="none" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round"/>
                    <rect x="172" y="224" width="56" height="16" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
                    <line x1="172" y1="232" x2="228" y2="232" stroke="#0f172a" stroke-width="1.5"/>
                    <!-- Кружка кофе с паром -->
                    <rect x="256" y="274" width="46" height="52" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M302 285 C319 285 319 315 302 315" fill="none" stroke="#0f172a" stroke-width="3"/>
                    <path d="M272 264 Q266 252 274 242 M286 264 Q280 252 288 242" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>
                </g>`;
        } else if (m.id === 'this_is_fine') {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#fef08a"/>
                <!-- Многослойное пламя и дым -->
                <path d="M0 345 L0 205 Q35 150 65 215 Q95 135 130 210 Q170 145 205 215 Q245 140 280 210 Q320 150 355 215 Q380 165 400 205 L400 345 Z" fill="#f97316"/>
                <path d="M0 345 L0 248 Q45 195 90 252 Q140 190 190 252 Q245 190 295 252 Q350 200 400 248 L400 345 Z" fill="#ef4444"/>
                <g filter="url(#dropSh)">
                    <!-- Деревянный стол с фактурой и дымящаяся кружка -->
                    <rect x="208" y="274" width="164" height="15" rx="3" fill="url(#woodGrad)" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="225" y="289" width="14" height="56" fill="#451a03"/>
                    <rect x="342" y="289" width="14" height="56" fill="#451a03"/>
                    <rect x="255" y="240" width="28" height="34" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M283 248 C294 248 294 266 283 266" fill="none" stroke="#0f172a" stroke-width="2.5"/>
                    <!-- Пёс за столом в котелке -->
                    <path d="M84 345 L98 242 L176 242 L190 345 Z" fill="#eab308" stroke="#0f172a" stroke-width="2.5"/>
                    <ellipse cx="145" cy="202" rx="46" ry="38" fill="#facc15" stroke="#0f172a" stroke-width="2.5"/>
                    <ellipse cx="104" cy="208" rx="12" ry="25" fill="#a16207" stroke="#0f172a" stroke-width="2.5"/>
                    <circle cx="136" cy="194" r="11" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                    <circle cx="164" cy="194" r="11" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                    <circle cx="136" cy="194" r="3.5" fill="#0f172a"/><circle cx="164" cy="194" r="3.5" fill="#0f172a"/>
                    <circle cx="189" cy="202" r="6.5" fill="#0f172a"/>
                    <path d="M132 220 Q152 228 174 216" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
                    <!-- Котелок с лентой -->
                    <rect x="110" y="159" width="68" height="8" rx="4" fill="#1e293b"/>
                    <path d="M120 159 C120 134 168 134 168 159 Z" fill="#1e293b"/>
                    <rect x="121" y="151" width="46" height="5" fill="#ef4444"/>
                    <!-- Комикс-облачко речи -->
                    <rect x="222" y="130" width="150" height="46" rx="18" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                    <polygon points="235,176 218,192 252,176" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                    <text x="297" y="159" text-anchor="middle" fill="#0f172a" font-family="Rubik,sans-serif" font-weight="900" font-size="16">ВСЁ ХОРОШО</text>
                </g>`;
        } else if (m.id === 'stonks') {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#1e3a8a"/>
                <rect x="0" y="55" width="400" height="290" fill="url(#studioSpot)"/>
                <!-- Сетка биржевого графика и свечи -->
                <path d="M0 115 H400 M0 180 H400 M0 245 H400 M80 55 V345 M180 55 V345 M280 55 V345" stroke="#3b82f6" stroke-width="1.5" opacity="0.4"/>
                <rect x="240" y="195" width="12" height="45" fill="#22c55e" opacity="0.6"/>
                <rect x="275" y="155" width="12" height="55" fill="#22c55e" opacity="0.6"/>
                <rect x="310" y="125" width="12" height="40" fill="#ef4444" opacity="0.6"/>
                <!-- Объёмная оранжевая стрелка графика вверх -->
                <g filter="url(#dropSh)">
                    <polyline points="20,315 135,245 195,270 355,112" fill="none" stroke="#f97316" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
                    <polygon points="378,90 328,105 362,140" fill="#fb923c" stroke="#9a3412" stroke-width="2"/>
                </g>
                <!-- 3D-манекен в строгом костюме с лацканами и галстуком -->
                <g filter="url(#dropSh)">
                    <path d="M52 345 L74 234 L216 234 L238 345 Z" fill="url(#suitDark)" stroke="#38bdf8" stroke-width="2"/>
                    <polygon points="120,234 145,298 170,234" fill="#ffffff"/>
                    <polygon points="105,234 128,285 120,234" fill="#1e293b"/>
                    <polygon points="185,234 162,285 170,234" fill="#1e293b"/>
                    <polygon points="145,240 137,296 145,314 153,296" fill="#0284c7" stroke="#0f172a" stroke-width="1.5"/>
                    <!-- Вытянутая голова манекена с бликом -->
                    <ellipse cx="145" cy="176" rx="39" ry="53" fill="url(#skinWarm)" stroke="#0f172a" stroke-width="2.5"/>
                    <ellipse cx="134" cy="152" rx="14" ry="8" fill="#ffffff" opacity="0.35"/>
                    <circle cx="132" cy="168" r="4.5" fill="#0f172a"/><circle cx="163" cy="168" r="4.5" fill="#0f172a"/>
                    <circle cx="130.5" cy="166.5" r="1.5" fill="#fff"/><circle cx="161.5" cy="166.5" r="1.5" fill="#fff"/>
                    <path d="M148 168 L155 186 L144 188" fill="none" stroke="#c2410c" stroke-width="2.5" stroke-linecap="round"/>
                    <path d="M134 202 Q153 213 170 198" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
                </g>`;
        } else if (m.id === 'zhdun') {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#e2e8f0"/>
                <rect x="0" y="55" width="400" height="290" fill="url(#studioSpot)"/>
                <!-- Деревянная скамейка с планками и болтами -->
                <g filter="url(#dropSh)">
                    <rect x="30" y="274" width="340" height="18" rx="4" fill="url(#woodGrad)" stroke="#0f172a" stroke-width="2.5"/>
                    <line x1="30" y1="283" x2="370" y2="283" stroke="#451a03" stroke-width="2"/>
                    <rect x="62" y="292" width="16" height="53" fill="#451a03" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="322" y="292" width="16" height="53" fill="#451a03" stroke="#0f172a" stroke-width="2.5"/>
                    <!-- Грузное тело Ждуна со складками и тенью -->
                    <ellipse cx="200" cy="238" rx="90" ry="70" fill="url(#furGrey)" stroke="#0f172a" stroke-width="3"/>
                    <path d="M126 222 Q200 245 274 222" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
                    <path d="M136 254 Q200 272 264 254" fill="none" stroke="#334155" stroke-width="3.5" stroke-linecap="round"/>
                    <!-- Голова морского слона с хоботком и усами -->
                    <ellipse cx="200" cy="154" rx="49" ry="41" fill="url(#furGrey)" stroke="#0f172a" stroke-width="3"/>
                    <path d="M180 164 C172 200 228 200 220 164" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5"/>
                    <circle cx="178" cy="144" r="6.5" fill="#0f172a"/><circle cx="222" cy="144" r="6.5" fill="#0f172a"/>
                    <circle cx="176" cy="142" r="2.2" fill="#ffffff"/><circle cx="220" cy="142" r="2.2" fill="#ffffff"/>
                    <path d="M170 162 L152 166 M172 168 L154 174 M230 162 L248 166 M228 168 L246 174" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
                    <!-- Сложенные человеческие руки -->
                    <ellipse cx="200" cy="248" rx="46" ry="19" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M184 233 L184 263 M195 231 L195 265 M205 231 L205 265 M216 233 L216 263" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>
                </g>`;
        } else if (m.id === 'medved') {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#dcfce7"/>
                <rect x="0" y="285" width="400" height="60" fill="#86efac"/>
                <!-- Детальные берёзки с листвой и корой -->
                <rect x="40" y="55" width="24" height="290" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                <path d="M40 90 H54 M50 135 H64 M40 185 H56 M48 235 H64 M40 275 H52" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
                <circle cx="52" cy="70" r="38" fill="#22c55e" opacity="0.85"/><circle cx="82" cy="82" r="28" fill="#16a34a" opacity="0.85"/>
                <rect x="336" y="55" width="24" height="290" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
                <path d="M336 105 H350 M346 155 H360 M336 210 H352 M344 260 H360" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
                <circle cx="348" cy="72" r="38" fill="#22c55e" opacity="0.85"/><circle cx="318" cy="84" r="28" fill="#16a34a" opacity="0.85"/>
                <!-- Бурый медведь в полный рост с когтями и светлым брюхом -->
                <g filter="url(#dropSh)">
                    <ellipse cx="200" cy="265" rx="70" ry="82" fill="url(#skinDark)" stroke="#0f172a" stroke-width="3"/>
                    <ellipse cx="200" cy="275" rx="40" ry="54" fill="#b45309"/>
                    <path d="M142 225 L92 146 L122 132 L164 205 Z" fill="url(#skinDark)" stroke="#0f172a" stroke-width="3"/>
                    <path d="M258 225 L308 146 L278 132 L236 205 Z" fill="url(#skinDark)" stroke="#0f172a" stroke-width="3"/>
                    <!-- Когти на поднятых лапах -->
                    <path d="M96 142 L90 130 M106 138 L103 126 M116 135 L116 123" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
                    <path d="M304 142 L310 130 M294 138 L297 126 M284 135 L284 123" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="152" cy="136" r="19" fill="url(#skinDark)" stroke="#0f172a" stroke-width="2.5"/>
                    <circle cx="152" cy="136" r="10" fill="#fed7aa"/>
                    <circle cx="248" cy="136" r="19" fill="url(#skinDark)" stroke="#0f172a" stroke-width="2.5"/>
                    <circle cx="248" cy="136" r="10" fill="#fed7aa"/>
                    <ellipse cx="200" cy="175" rx="55" ry="46" fill="url(#skinDark)" stroke="#0f172a" stroke-width="3"/>
                    <ellipse cx="200" cy="188" rx="29" ry="21" fill="url(#skinWarm)" stroke="#0f172a" stroke-width="2.5"/>
                    <ellipse cx="200" cy="178" rx="11" ry="6.5" fill="#0f172a"/>
                    <circle cx="176" cy="161" r="6" fill="#0f172a"/><circle cx="224" cy="161" r="6" fill="#0f172a"/>
                    <circle cx="174" cy="159" r="2" fill="#fff"/><circle cx="222" cy="159" r="2" fill="#fff"/>
                    <path d="M184 196 Q200 209 216 196" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
                </g>`;
        } else if (m.id === 'nichosi') {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#fef08a"/>
                <rect x="0" y="55" width="400" height="290" fill="url(#studioSpot)"/>
                <!-- Сияющие лучи удивления за спиной -->
                <g opacity="0.22" fill="#f59e0b">
                    <polygon points="200,190 60,55 120,55"/><polygon points="200,190 280,55 340,55"/>
                    <polygon points="200,190 0,140 0,200"/><polygon points="200,190 400,140 400,200"/>
                </g>
                <g filter="url(#dropSh)">
                    <!-- Тело и поднятые вверх руки с пальцами -->
                    <path d="M138 345 L152 245 L248 245 L262 345 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                    <path d="M146 265 L96 152 L122 145 L162 245 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                    <path d="M254 265 L304 152 L278 145 L238 245 Z" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                    <!-- Голова с тенью и объёмные синие волосы -->
                    <circle cx="200" cy="186" r="56" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="146,154 152,102 182,134 200,90 218,134 248,102 254,154" fill="#0284c7" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="164,148 172,116 192,138 200,104 208,138 228,116 236,148" fill="#38bdf8"/>
                    <!-- Огромные удивлённые глаза и рот -->
                    <circle cx="176" cy="172" r="12" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                    <circle cx="224" cy="172" r="12" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
                    <circle cx="176" cy="172" r="4.5" fill="#0f172a"/><circle cx="224" cy="172" r="4.5" fill="#0f172a"/>
                    <circle cx="174" cy="170" r="1.5" fill="#ffffff"/><circle cx="222" cy="170" r="1.5" fill="#ffffff"/>
                    <ellipse cx="200" cy="212" rx="19" ry="25" fill="#be123c" stroke="#0f172a" stroke-width="3"/>
                    <path d="M188 224 Q200 214 212 224" fill="#fb7185"/>
                </g>`;
        } else if (m.id === 'keanu') {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#cbd5e1"/>
                <rect x="0" y="295" width="400" height="50" fill="#94a3b8"/>
                <!-- Деревянная скамейка со спинкой и ножками -->
                <g filter="url(#dropSh)">
                    <rect x="25" y="218" width="350" height="14" rx="3" fill="url(#woodGrad)" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="25" y="242" width="350" height="14" rx="3" fill="url(#woodGrad)" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="20" y="268" width="360" height="18" rx="4" fill="url(#woodGrad)" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="52" y="286" width="16" height="59" fill="#451a03" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="332" y="286" width="16" height="59" fill="#451a03" stroke="#0f172a" stroke-width="2.5"/>
                    <!-- Киану в тёмном пиджаке и джинсах -->
                    <path d="M132 268 L144 172 L236 172 L248 268 Z" fill="url(#suitDark)" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="142" y="268" width="24" height="62" rx="6" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/>
                    <rect x="214" y="268" width="24" height="62" rx="6" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.5"/>
                    <!-- Ботинки -->
                    <rect x="136" y="324" width="34" height="12" rx="5" fill="#0f172a"/>
                    <rect x="210" y="324" width="34" height="12" rx="5" fill="#0f172a"/>
                    <!-- Длинные волосы, борода и грустный взгляд вниз -->
                    <path d="M154 124 C154 92 226 92 226 124 L234 188 L146 188 Z" fill="#0f172a"/>
                    <ellipse cx="190" cy="142" rx="26" ry="33" fill="url(#skinWarm)" stroke="#0f172a" stroke-width="2.5"/>
                    <path d="M167 152 C167 178 213 178 213 152 L203 158 L177 158 Z" fill="#1e293b"/>
                    <path d="M173 138 L184 140 M207 138 L196 140" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
                    <!-- Сэндвич в руке и голубь рядом на скамейке -->
                    <polygon points="174,230 210,222 212,237 175,243" fill="#facc15" stroke="#0f172a" stroke-width="2.5"/>
                    <line x1="175" y1="237" x2="211" y2="230" stroke="#16a34a" stroke-width="3"/>
                    <g transform="translate(295, 250)">
                        <ellipse cx="0" cy="8" rx="14" ry="9" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
                        <circle cx="-10" cy="0" r="6" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
                        <polygon points="-16,0 -21,2 -16,4" fill="#f59e0b"/>
                    </g>
                </g>`;
        } else {
            scene = `
                <rect x="0" y="55" width="400" height="290" fill="#fef3c7"/>
                <rect x="0" y="55" width="400" height="290" fill="url(#studioSpot)"/>
                <g filter="url(#dropSh)">
                    <!-- Рыжая сиба-ину со скрещёнными лапами и белой грудкой -->
                    <path d="M112 345 C112 242 288 242 288 345 Z" fill="url(#furGinger)" stroke="#0f172a" stroke-width="3"/>
                    <ellipse cx="200" cy="305" rx="46" ry="38" fill="#ffffff"/>
                    <polygon points="134,155 130,92 174,132" fill="url(#furGinger)" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="140,146 138,108 166,133" fill="#fed7aa"/>
                    <polygon points="266,155 270,92 226,132" fill="url(#furGinger)" stroke="#0f172a" stroke-width="3"/>
                    <polygon points="260,146 262,108 234,133" fill="#fed7aa"/>
                    <ellipse cx="200" cy="185" rx="70" ry="59" fill="url(#furGinger)" stroke="#0f172a" stroke-width="3"/>
                    <path d="M132 192 Q200 174 268 192 C268 240 132 240 132 192 Z" fill="#ffffff"/>
                    <!-- Хитрый взгляд вбок -->
                    <circle cx="172" cy="172" r="9.5" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="228" cy="172" r="9.5" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
                    <circle cx="169" cy="172" r="5.5" fill="#0f172a"/><circle cx="225" cy="172" r="5.5" fill="#0f172a"/>
                    <circle cx="167" cy="170" r="2" fill="#ffffff"/><circle cx="223" cy="170" r="2" fill="#ffffff"/>
                    <ellipse cx="200" cy="196" rx="11" ry="7.5" fill="#0f172a"/>
                    <path d="M184 212 Q200 221 216 212" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
                    <!-- Скрещённые передние лапы -->
                    <ellipse cx="176" cy="332" rx="34" ry="13" fill="#fed7aa" stroke="#0f172a" stroke-width="2.5"/>
                    <ellipse cx="224" cy="332" rx="34" ry="13" fill="#fed7aa" stroke="#0f172a" stroke-width="2.5"/>
                </g>
                <text x="64" y="118" fill="#e11d48" font-family="Nunito,sans-serif" font-weight="900" font-size="19" transform="rotate(-12 64 118)">ВАУ!</text>
                <text x="328" y="132" fill="#0284c7" font-family="Nunito,sans-serif" font-weight="900" font-size="17" transform="rotate(10 328 132)">ТАКОЙ НОВЫЙ ГОД</text>
                <text x="72" y="264" fill="#16a34a" font-family="Nunito,sans-serif" font-weight="900" font-size="17">МНОГО ОЛИВЬЕ</text>`;
        }

        const svg = `<svg viewBox="0 0 400 390" xmlns="${ns}">
            ${defs}
            <rect width="400" height="55" fill="#0f172a"/>
            <text x="200" y="34" text-anchor="middle" fill="#ffffff" font-family="Rubik,sans-serif" font-weight="900" font-size="15" textLength="370" lengthAdjust="spacingAndGlyphs">${m.top}</text>
            ${scene}
            <rect y="345" width="400" height="45" fill="#0f172a"/>
            <text x="200" y="373" text-anchor="middle" fill="#fde68a" font-family="Nunito,sans-serif" font-weight="900" font-size="16">${m.title}</text>
        </svg>`;

        return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    }
};
