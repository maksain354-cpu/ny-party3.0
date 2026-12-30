const MiniMqtt = {
    connect(urls, clientId, onOpen, onMsg, onFail) {
        let idx = 0, ws = null, ping = null, openedOnce = false, stopped = false, pktId = 1;
        let sessionOpen = false;
        const enc = new TextEncoder(), dec = new TextDecoder();
        const outQueue = new Array();
        let flushing = false;
        let rxBuf = new Uint8Array(0);

        const strBytes = (s) => {
            const b = enc.encode(s);
            return Array.of(b.length >> 8, b.length & 255, ...b);
        };

        const pack = (type, body) => {
            const lenBytes = new Array();
            let x = body.length;
            do {
                let d = x % 128;
                x = Math.floor(x / 128);
                if (x > 0) d |= 128;
                lenBytes.push(d);
            } while (x > 0);
            return Uint8Array.of(type, ...lenBytes, ...body);
        };

        const flushOut = () => {
            if (flushing || outQueue.length === 0 || stopped) return;
            if (!ws || ws.readyState !== 1 || !sessionOpen) {
                flushing = true;
                setTimeout(() => { flushing = false; flushOut(); }, 200);
                return;
            }
            flushing = true;
            const item = outQueue.shift();
            try {
                ws.send(pack(0x30, [...strBytes(item.t), ...enc.encode(item.msg)]));
            } catch (e) {
                outQueue.unshift(item);
            }
            setTimeout(() => { flushing = false; flushOut(); }, 60);
        };

        const tryBroker = () => {
            if (stopped) return;
            if (idx >= urls.length) {
                if (!openedOnce) { if (onFail) onFail(); return; }
                idx = 0;
            }
            sessionOpen = false;
            rxBuf = new Uint8Array(0);
            ws = new WebSocket(urls[idx], 'mqtt');
            ws.binaryType = 'arraybuffer';
            const failTimer = setTimeout(() => { if (!sessionOpen) { try { ws.close(); } catch (e) {} } }, 4500);

            ws.onopen = () => {
                const vh = Array.of(0, 4, 77, 81, 84, 84, 4, 2, 0, 30);
                ws.send(pack(0x10, [...vh, ...strBytes(clientId)]));
            };
            ws.onmessage = (ev) => {
                const chunk = new Uint8Array(ev.data);
                const merged = new Uint8Array(rxBuf.length + chunk.length);
                merged.set(rxBuf);
                merged.set(chunk, rxBuf.length);
                rxBuf = merged;

                let pos = 0;
                while (pos < rxBuf.length) {
                    if (pos + 2 > rxBuf.length) break;
                    const hdr = rxBuf[pos];
                    let mult = 1, rem = 0, b, p = pos + 1, ok = false;
                    while (p < rxBuf.length) {
                        b = rxBuf[p++];
                        rem += (b & 127) * mult;
                        mult *= 128;
                        if ((b & 128) === 0) { ok = true; break; }
                    }
                    if (!ok || p + rem > rxBuf.length) break;
                    const end = p + rem;

                    if ((hdr & 0xf0) === 0x20 && !sessionOpen) {
                        sessionOpen = true; openedOnce = true; clearTimeout(failTimer);
                        ping = setInterval(() => { if (ws && ws.readyState === 1) ws.send(Uint8Array.of(0xc0, 0)); }, 12000);
                        if (onOpen) onOpen();
                        flushOut();
                    } else if ((hdr & 0xf0) === 0x30) {
                        const tLen = (rxBuf[p] << 8) | rxBuf[p + 1];
                        let pStart = p + 2 + tLen;
                        if ((hdr & 0x06) > 0) pStart += 2;
                        const text = dec.decode(rxBuf.slice(pStart, end));
                        if (onMsg) onMsg(text);
                    }
                    pos = end;
                }
                rxBuf = rxBuf.slice(pos);
            };
            ws.onerror = () => {};
            ws.onclose = () => {
                sessionOpen = false;
                clearTimeout(failTimer); clearInterval(ping);
                if (stopped) return;
                if (!openedOnce) { idx++; tryBroker(); }
                else { setTimeout(tryBroker, 700); }
            };
        };
        tryBroker();
        return {
            sub: (t) => {
                if (!ws || ws.readyState !== 1) return;
                const id = ++pktId;
                const body = Array.of((id >> 8) & 255, id & 255, ...strBytes(t), 0);
                ws.send(pack(0x82, body));
            },
            pub: (t, msg) => {
                outQueue.push({ t: t, msg: msg });
                flushOut();
            },
            close: () => { stopped = true; sessionOpen = false; clearInterval(ping); try { ws.close(); } catch (e) {} }
        };
    }
};
const Network = {
    sock: null,
    roomCode: '',
    myId: '',
    connections: {},
    lastPackets: {},
    syncLoop: null,
    seqNum: 0,
    msgSeq: 0,
    seenMsgs: new Set(),

    brokers() {
        return Array.of(['wss:/', 'broker.emqx.io:8084', 'mqtt'].join('/'));
    },

    generateCode() {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        for (let i = 0; i < 4; i++) code += chars.charAt(Math.floor(Math.random() * chars.length));
        return code;
    },

    initHost(preferredCode, onDataReceived, onPlayerLeave) {
        this.roomCode = preferredCode || this.generateCode();
        this.seenMsgs.clear();
        this.seqNum = 0;
        const cid = 'ny27h_' + this.roomCode + '_' + Math.random().toString(16).slice(2, 6);
        clearInterval(this.syncLoop);
        this.syncLoop = setInterval(() => {
            if (!this.sock) return;
            Object.keys(this.connections).forEach(peerId => {
                if (this.lastPackets[peerId]) {
                    this.sock.pub(`ny27/${this.roomCode}/p/${peerId}`, this.lastPackets[peerId]);
                }
            });
        }, 8000);

        this.sock = MiniMqtt.connect(
            this.brokers(),
            cid,
            () => {
                this.sock.sub(`ny27/${this.roomCode}/host`);
                if (window.onRoomReady) window.onRoomReady(this.roomCode);
            },
            (raw) => {
                try {
                    const pkt = JSON.parse(raw);
                    if (!pkt || !pkt.from || !pkt.payload) return;
                    if (pkt.mid) {
                        if (this.seenMsgs.has(pkt.mid)) return;
                        this.seenMsgs.add(pkt.mid);
                    }
                    this.connections[pkt.from] = true;
                    if (pkt.payload.type === 'LEAVE') {
                        delete this.connections[pkt.from];
                        delete this.lastPackets[pkt.from];
                        if (onPlayerLeave) onPlayerLeave(pkt.from);
                    } else if (onDataReceived) {
                        onDataReceived(pkt.from, pkt.payload);
                    }
                } catch (e) {}
            },
            () => alert('Не удалось подключиться к серверу игры. Проверьте интернет и обновите страницу.')
        );
    },

    sendToPlayer(peerId, payload) {
        if (!this.sock) return;
        const packet = Object.assign({}, payload);
        if (packet.type !== 'TIMER_START' && packet.type !== 'TIMER_STOP' && packet.type !== 'RESET_GAME' && packet.type !== 'JOINED') {
            packet._seq = ++this.seqNum;
            const raw = JSON.stringify(packet);
            this.lastPackets[peerId] = raw;
            this.sock.pub(`ny27/${this.roomCode}/p/${peerId}`, raw);
        } else {
            this.sock.pub(`ny27/${this.roomCode}/p/${peerId}`, JSON.stringify(packet));
        }
    },

    resendTo(peerId) {
        if (this.sock && this.lastPackets[peerId]) {
            this.sock.pub(`ny27/${this.roomCode}/p/${peerId}`, this.lastPackets[peerId]);
        }
    },

    broadcast(payload) {
        Object.keys(this.connections).forEach(peerId => {
            this.sendToPlayer(peerId, payload);
        });
    },

    connectToHost(code, onConnected, onDataFromHost, onDisconnected, onError) {
        this.roomCode = code.trim().toUpperCase();
        this.myId = 'u_' + Math.random().toString(36).substring(2, 9);
        this.msgSeq = 0;
        if (this.sock) this.sock.close();
        let firstJoin = true;
        let everConnected = false;
        const joinPayload = window.__ny27JoinPayload || null;

        this.sock = MiniMqtt.connect(
            this.brokers(),
            'ny27c_' + this.myId,
            () => {
                // MQTT subscriptions are per-connection: always subscribe again after reconnect.
                this.sock.sub(`ny27/${this.roomCode}/p/${this.myId}`);
                if (firstJoin) {
                    firstJoin = false;
                    everConnected = true;
                    setTimeout(() => { if (onConnected) onConnected(); }, 250);
                } else {
                    // Re-identify with the same peer ID; host treats JOIN idempotently.
                    setTimeout(() => {
                        if (joinPayload) this.sendToHost(joinPayload);
                        this.sendToHost({ type: 'SYNC_ME' });
                    }, 250);
                }
            },
            (raw) => {
                try {
                    const data = JSON.parse(raw);
                    if (onDataFromHost) onDataFromHost(data);
                } catch (e) {}
            },
            () => {
                if (!everConnected && onError) onError();
                else if (onDisconnected) onDisconnected();
            }
        );
    },

    sendToHost(payload) {
        if (!this.sock) return;
        const mid = this.myId + '_' + (++this.msgSeq);
        const raw = JSON.stringify({ from: this.myId, mid: mid, payload: payload });
        const topic = `ny27/${this.roomCode}/host`;
        this.sock.pub(topic, raw);
        setTimeout(() => { if (this.sock) this.sock.pub(topic, raw); }, 700);
        setTimeout(() => { if (this.sock) this.sock.pub(topic, raw); }, 1800);
    }
};

window.addEventListener('beforeunload', () => {
    if (Network.myId && Network.sock) Network.sendToHost({ type: 'LEAVE' });
});
