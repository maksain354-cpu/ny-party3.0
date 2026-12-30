const OfflineQR = {
    draw(container, text, size = 160) {
        if (!container) return;
        try {
            const matrix = this.encode(text);
            const count = matrix.length;
            const cell = Math.floor(size / (count + 2));
            const realSize = cell * (count + 2);

            const canvas = document.createElement('canvas');
            canvas.width = realSize;
            canvas.height = realSize;
            canvas.style.cssText = 'display:block; border-radius:6px;';
            const ctx = canvas.getContext('2d');

            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, realSize, realSize);
            ctx.fillStyle = '#0f172a';
            for (let r = 0; r < count; r++) {
                for (let c = 0; c < count; c++) {
                    if (matrix[r][c]) {
                        ctx.fillRect((c + 1) * cell, (r + 1) * cell, cell, cell);
                    }
                }
            }
            container.innerHTML = '';
            container.appendChild(canvas);
        } catch (e) {
            container.innerHTML = `<div style="color:#0f172a; font-weight:900; font-size:0.85rem; padding:10px; word-break:break-all;">${text}</div>`;
        }
    },

    encode(text) {
        const bytes = Array.from(new TextEncoder().encode(text));
        const caps = '0,17,32,53,78,106'.split(',').map(Number);
        const totals = '0,26,44,70,100,134'.split(',').map(Number);
        const datas = '0,19,34,55,80,108'.split(',').map(Number);
        let ver = caps.findIndex(c => c >= bytes.length);
        if (ver < 1) throw new Error('Too long');

        const bits = Array.of(0, 1, 0, 0);
        const pushBits = (val, len) => {
            for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
        };
        pushBits(bytes.length, 8);
        bytes.forEach(b => pushBits(b, 8));
        const maxBits = datas[ver] * 8;
        for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
        while (bits.length % 8 !== 0) bits.push(0);

        const codewords = [];
        for (let i = 0; i < bits.length; i += 8) {
            let b = 0;
            for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
            codewords.push(b);
        }
        const pads = Array.of(0xec, 0x11);
        for (let i = 0; codewords.length < datas[ver]; i++) codewords.push(pads[i % 2]);

        const ecCount = totals[ver] - datas[ver];
        const fullData = codewords.concat(this.rsEncode(codewords, ecCount));
        return this.buildMatrix(ver, fullData);
    },
    rsEncode(data, ecCount) {
        const exp = new Uint8Array(512), log = new Uint8Array(256);
        for (let i = 0, v = 1; i < 255; i++) {
            exp[i] = exp[i + 255] = v;
            log[v] = i;
            v = (v << 1) ^ (v & 128 ? 0x11d : 0);
        }
        let gen = Array.of(1);
        for (let i = 0; i < ecCount; i++) {
            const next = new Array(gen.length + 1).fill(0);
            for (let j = 0; j < gen.length; j++) {
                next[j] ^= gen[j];
                next[j + 1] ^= exp[log[gen[j]] + i];
            }
            gen = next;
        }
        const rem = new Array(ecCount).fill(0);
        for (const byte of data) {
            const factor = byte ^ rem.shift();
            rem.push(0);
            if (factor !== 0) {
                for (let j = 0; j < ecCount; j++) rem[j] ^= exp[log[gen[j + 1]] + log[factor]];
            }
        }
        return rem;
    },

    buildMatrix(ver, codewords) {
        const n = 17 + 4 * ver;
        const m = Array.from({ length: n }, () => new Array(n).fill(null));
        const res = Array.from({ length: n }, () => new Array(n).fill(false));
        const set = (r, c, v) => { if (r >= 0 && r < n && c >= 0 && c < n) { m[r][c] = v ? 1 : 0; res[r][c] = true; } };

        const finder = (r0, c0) => {
            for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
                const dark = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
                set(r0 + r, c0 + c, dark);
            }
        };
        finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
        if (ver >= 2) {
            const a = n - 7;
            for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) {
                set(a + r, a + c, Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0));
            }
        }
        for (let i = 8; i < n - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
        for (let i = 0; i < 9; i++) { res[8][i] = res[i][8] = true; }
        for (let i = 0; i < 8; i++) { res[8][n - 1 - i] = true; if (i < 7) res[n - 1 - i][8] = true; }
        set(n - 8, 8, 1);

        let bitIdx = 0, dir = -1;
        for (let col = n - 1; col > 0; col -= 2) {
            if (col === 6) col--;
            for (let i = 0; i < n; i++) {
                const r = dir === -1 ? n - 1 - i : i;
                for (let dc = 0; dc < 2; dc++) {
                    const c = col - dc;
                    if (!res[r][c]) {
                        const bit = bitIdx < codewords.length * 8 ? (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1 : 0;
                        bitIdx++;
                        m[r][c] = bit ^ ((r + c) % 2 === 0 ? 1 : 0);
                    }
                }
            }
            dir = -dir;
        }
        const fmt = 0x77c4;
        for (let i = 0; i < 15; i++) {
            const b = (fmt >> i) & 1;
            m[i < 6 ? i : i < 8 ? i + 1 : n - 15 + i][8] = b;
            m[8][i < 8 ? n - 1 - i : i < 9 ? 15 - i : 14 - i] = b;
        }
        return m;
    }
};
