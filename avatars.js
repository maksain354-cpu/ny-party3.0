const Avatars = {
    list: [
        { id: 'santa', name: 'Клаус', scene: 'night', skin: '#ffcdb2', shade: '#e5989b', hair: '#ffffff', hairShade: '#cbd5e1', beard: 'full', outfit: '#e11d48', outfitShade: '#9f1239', acc: 'santa_hat' },
        { id: 'elf_boy', name: 'Эльф', scene: 'aurora', skin: '#ffe5d9', shade: '#f4acb7', hair: '#facc15', hairShade: '#ca8a04', beard: 'none', outfit: '#16a34a', outfitShade: '#14532d', acc: 'elf_hat' },
        { id: 'snow_girl', name: 'Снегурка', scene: 'ice', skin: '#fff0f3', shade: '#ffb3c1', hair: '#38bdf8', hairShade: '#0284c7', braids: true, outfit: '#0284c7', outfitShade: '#1e3a8a', acc: 'crown' },
        { id: 'deer', name: 'Рудольф', scene: 'forest', skin: '#b45309', shade: '#78350f', hair: '#78350f', hairShade: '#451a03', redNose: true, outfit: '#dc2626', outfitShade: '#7f1d1d', acc: 'antlers' },
        { id: 'grinch', name: 'Гринч', scene: 'frost', skin: '#84cc16', shade: '#4d7c0f', hair: '#4d7c0f', hairShade: '#365314', brow: 'angry', outfit: '#e11d48', outfitShade: '#881337', acc: 'santa_hat' },
        { id: 'snowman', name: 'Олаф', scene: 'twilight', skin: '#f8fafc', shade: '#cbd5e1', hair: '#94a3b8', hairShade: '#64748b', carrot: true, outfit: '#0ea5e9', outfitShade: '#0369a1', acc: 'top_hat' },
        { id: 'ginger', name: 'Пряня', scene: 'mint', skin: '#c2410c', shade: '#7c2d12', hair: '#ffffff', hairShade: '#e2e8f0', icing: true, outfit: '#7c2d12', outfitShade: '#431407', acc: 'bow' },
        { id: 'wizard', name: 'Морозко', scene: 'magic', skin: '#fde68a', shade: '#d97706', hair: '#f1f5f9', hairShade: '#94a3b8', beard: 'long', outfit: '#1d4ed8', outfitShade: '#1e3a8a', acc: 'wizard_hat' },
        { id: 'party_girl', name: 'Звезда', scene: 'neon', skin: '#fbcfe8', shade: '#f472b6', hair: '#c084fc', hairShade: '#7e22ce', braids: true, outfit: '#db2777', outfitShade: '#831843', acc: 'headphones' },
        { id: 'hipster', name: 'Стиляга', scene: 'sunset', skin: '#fed7aa', shade: '#fb923c', hair: '#1e293b', hairShade: '#0f172a', beard: 'hipster', outfit: '#059669', outfitShade: '#064e3b', acc: 'glasses' },
        { id: 'penguin', name: 'Пингви', scene: 'ocean', skin: '#1e293b', shade: '#0f172a', hair: '#0f172a', hairShade: '#020617', beak: true, outfit: '#f8fafc', outfitShade: '#cbd5e1', acc: 'scarf' },
        { id: 'queen', name: 'Королева', scene: 'royal', skin: '#f3e8ff', shade: '#d8b4fe', hair: '#f43f5e', hairShade: '#be123c', braids: true, outfit: '#7e22ce', outfitShade: '#4c1d95', acc: 'crown' }
    ],

    getDataUrl(avatarId) {
        const c = this.list.find(a => a.id === avatarId) || this.list[0];
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        const p = 4; // сетка 32x32 (32 * 4 = 128px)

        const px = (x, y, w, h, col) => {
            ctx.fillStyle = col;
            ctx.fillRect(x * p, y * p, w * p, h * p);
        };

        // 1. Детализированные пиксельные фоны-сцены
        const scenes = {
            night: ['#0f172a', '#1e3a8a', '#0284c7'],
            aurora: ['#1e1b4b', '#4c1d95', '#0d9488'],
            ice: ['#164e63', '#0284c7', '#38bdf8'],
            forest: ['#052e16', '#14532d', '#15803d'],
            frost: ['#172554', '#1d4ed8', '#60a5fa'],
            twilight: ['#2e1065', '#5b21b6', '#8b5cf6'],
            mint: ['#042f2e', '#115e59', '#14b8a6'],
            magic: ['#1e1b4b', '#312e81', '#6366f1'],
            neon: ['#4c0519', '#9d174d', '#ec4899'],
            sunset: ['#451a03', '#9a3412', '#ea580c'],
            ocean: ['#083344', '#0e7490', '#06b6d4'],
            royal: ['#3b0764', '#6b21a8', '#a855f7']
        };
        const pal = scenes[c.scene] || scenes.night;
        px(0, 0, 32, 12, pal[0]);
        px(0, 12, 32, 10, pal[1]);
        px(0, 22, 32, 10, pal[2]);
        // Пиксельные звёздочки и снежинки на фоне
        px(3, 4, 1, 1, '#ffffff'); px(27, 5, 1, 1, '#ffffff');
        px(5, 14, 1, 1, 'rgba(255,255,255,0.6)'); px(26, 13, 1, 1, 'rgba(255,255,255,0.6)');
        px(2, 9, 2, 1, 'rgba(255,255,255,0.35)'); px(28, 8, 2, 1, 'rgba(255,255,255,0.35)');

        // 2. Плечи и свитер с тенями и узором (сетка 32x32)
        px(6, 24, 20, 8, c.outfit);
        px(4, 26, 24, 6, c.outfit);
        px(23, 24, 3, 8, c.outfitShade);
        px(26, 26, 2, 6, c.outfitShade);
        // Воротник и праздничная планка
        px(12, 23, 8, 2, '#ffffff');
        px(14, 25, 4, 7, '#f8fafc');
        px(15, 26, 2, 2, '#ffbe0b');
        px(15, 29, 2, 2, '#ffbe0b');
        // Пиксельный орнамент на груди
        px(8, 27, 2, 1, '#ffffff'); px(9, 26, 1, 3, '#ffffff');
        px(21, 27, 2, 1, '#ffffff'); px(21, 26, 1, 3, '#ffffff');

        // 3. Шея и голова с плавной светотенью
        px(13, 20, 6, 4, c.shade);
        px(13, 20, 4, 3, c.skin);
        px(9, 9, 14, 12, c.skin);
        px(8, 11, 16, 8, c.skin);
        px(21, 10, 2, 10, c.shade); // объёмная тень справа
        px(23, 12, 1, 6, c.shade);
        // Уши
        px(7, 14, 1, 3, c.skin);
        px(24, 14, 1, 3, c.shade);
        // 4. Волосы с прядями и тенью
        px(9, 8, 14, 3, c.hair);
        px(8, 9, 2, 7, c.hair);
        px(22, 9, 2, 7, c.hairShade);
        px(11, 11, 2, 1, c.hair);
        px(16, 11, 3, 1, c.hair);
        if (c.braids) {
            px(7, 15, 2, 10, c.hair);
            px(23, 15, 2, 10, c.hairShade);
            px(7, 23, 2, 1, '#ff006e');
            px(23, 23, 2, 1, '#ff006e');
        }

        // 5. Выразительные глаза (2x3 пикселя + зрачок + белый блик)
        px(11, 14, 2, 3, '#ffffff');
        px(19, 14, 2, 3, '#ffffff');
        px(12, 14, 1, 3, '#0f172a');
        px(19, 14, 1, 3, '#0f172a');
        px(11, 14, 1, 1, '#ffffff');
        px(19, 14, 1, 1, '#ffffff');

        // Брови
        if (c.brow === 'angry') {
            px(10, 12, 2, 1, c.hairShade); px(12, 13, 2, 1, c.hairShade);
            px(20, 12, 2, 1, c.hairShade); px(18, 13, 2, 1, c.hairShade);
        } else {
            px(11, 12, 2, 1, c.hairShade);
            px(19, 12, 2, 1, c.hairShade);
        }

        // 6. Нос, клюв, румянец и рот
        if (c.redNose) {
            px(15, 16, 2, 2, '#ef4444');
            px(15, 16, 1, 1, '#fca5a5');
        } else if (c.carrot) {
            px(15, 16, 4, 2, '#f97316');
            px(19, 16, 2, 1, '#ea580c');
        } else if (c.beak) {
            px(14, 16, 4, 2, '#f59e0b');
            px(15, 18, 2, 1, '#d97706');
        } else {
            px(9, 17, 2, 1, '#f43f5e');
            px(21, 17, 2, 1, '#f43f5e');
            px(15, 16, 2, 1, c.shade);
        }

        // Борода или улыбка
        if (c.beard === 'full' || c.beard === 'long') {
            const len = c.beard === 'long' ? 8 : 5;
            px(9, 18, 14, 3, c.hair);
            px(10, 21, 12, len, c.hair);
            px(12, 21 + len, 8, 2, c.hairShade);
            px(14, 18, 4, 1, '#e11d48');
        } else if (c.beard === 'hipster') {
            px(9, 18, 14, 3, c.hair);
            px(11, 21, 10, 2, c.hairShade);
            px(14, 19, 4, 1, '#ffffff');
        } else if (!c.beak) {
            px(14, 19, 4, 1, '#e11d48');
            px(13, 18, 1, 1, '#e11d48');
            px(18, 18, 1, 1, '#e11d48');
        }

        // 7. Детализированные новогодние аксессуары (32x32)
        if (c.acc === 'santa_hat') {
            px(8, 7, 16, 2, '#ffffff');
            px(9, 4, 13, 3, '#ef4444');
            px(11, 2, 9, 2, '#dc2626');
            px(21, 5, 3, 2, '#ef4444');
            px(23, 6, 3, 3, '#ffffff');
        } else if (c.acc === 'elf_hat') {
            px(8, 7, 16, 2, '#facc15');
            px(10, 4, 12, 3, '#16a34a');
            px(13, 1, 6, 3, '#15803d');
            px(15, 0, 2, 1, '#ef4444');
        } else if (c.acc === 'crown') {
            px(9, 5, 14, 3, '#facc15');
            px(9, 3, 2, 2, '#facc15');
            px(15, 2, 2, 3, '#facc15');
            px(21, 3, 2, 2, '#facc15');
            px(15, 6, 2, 1, '#ef4444');
        } else if (c.acc === 'antlers') {
            px(10, 2, 1, 6, '#78350f'); px(8, 4, 2, 1, '#78350f'); px(11, 3, 2, 1, '#78350f');
            px(21, 2, 1, 6, '#78350f'); px(22, 4, 2, 1, '#78350f'); px(19, 3, 2, 1, '#78350f');
        } else if (c.acc === 'top_hat') {
            px(7, 7, 18, 2, '#1e293b');
            px(10, 1, 12, 6, '#1e293b');
            px(10, 5, 12, 2, '#ef4444');
        } else if (c.acc === 'wizard_hat') {
            px(6, 7, 20, 2, '#1d4ed8');
            px(10, 4, 12, 3, '#1d4ed8');
            px(13, 1, 6, 3, '#1e3a8a');
            px(15, 4, 2, 2, '#facc15');
        } else if (c.acc === 'headphones') {
            px(9, 6, 14, 2, '#38bdf8');
            px(6, 12, 2, 5, '#f43f5e');
            px(24, 12, 2, 5, '#f43f5e');
        } else if (c.acc === 'glasses') {
            px(9, 13, 6, 4, '#38bdf8');
            px(17, 13, 6, 4, '#38bdf8');
            px(15, 14, 2, 1, '#0f172a');
            px(10, 14, 2, 1, '#ffffff');
            px(18, 14, 2, 1, '#ffffff');
        } else if (c.acc === 'scarf') {
            px(9, 22, 14, 3, '#ef4444');
            px(19, 25, 3, 6, '#ef4444');
            px(19, 27, 3, 1, '#ffffff');
        } else if (c.acc === 'bow') {
            px(13, 23, 2, 3, '#ef4444');
            px(17, 23, 2, 3, '#ef4444');
            px(15, 24, 2, 1, '#facc15');
        }

        return canvas.toDataURL('image/png');
    },

    renderImg(avatarId, size = 56) {
        const url = this.getDataUrl(avatarId);
        return `<img src="${url}" class="pixel-avatar" style="width:${size}px; height:${size}px;" alt="avatar">`;
    }
};
