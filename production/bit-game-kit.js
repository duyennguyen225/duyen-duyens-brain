// BIT GAME KIT — bộ tài nguyên dùng chung khi dựng game cho Bit.
// Hướng dẫn dùng + lý do từng lựa chọn: wiki/khai-niem/bit-ho-so-ca-nhan-hoa.md mục "Bộ thiết kế game".
// Nhúng: <script src="bit-game-kit.js"></script> (khi publish Artifact, đưa file này vào `files`).
// Đã dùng lần đầu ở game Speed Rounds #1 (production/bit-speed-rounds-game.html, 27/9/2026).
(function () {
  // ---------- Bảng màu ----------
  // Nền tối "vũ trụ" + vàng làm màu nhấn. Màu nhóm lấy ưu tiên từ 4 màu Bit thích:
  // xanh lá, vàng, đỏ, xanh dương; thêm cam/tím khi cần > 4 nhóm.
  const PALETTE = {
    ground: "#12132b", ground2: "#1a1c3d", surface: "#22254d", line: "#34386b",
    ink: "#f3f1ff", muted: "#a3a6d4",
    gold: "#ffc940", goldDeep: "#b3771a",
    green: "#41d99b", yellow: "#f5c542", red: "#ff5a5f", blue: "#3fa7f5",
    orange: "#ff9147", purple: "#a58bff", pink: "#ff7fa3",
    think: "#ffb13b", talk: "#41d99b"
  };

  // ---------- Font (Google Fonts, có tiếng Việt) ----------
  const FONTS = {
    link: "https://fonts.googleapis.com/css2?family=Bungee&family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap",
    display: '"Bungee", "Arial Black", system-ui, sans-serif',   // tiêu đề, số, nhãn game
    body: '"Be Vietnam Pro", "Segoe UI", system-ui, sans-serif'  // chữ đọc
  };

  // ---------- Icon theo sở thích thật của Bit (SVG nét 24x24, stroke=currentColor) ----------
  const ICONS = {
    rocket: '<path d="M12 2c3 2 5 5.5 5 10l-2 4H9l-2-4c0-4.5 2-8 5-10z"/><circle cx="12" cy="9" r="2"/><path d="M9 16l-3 3M15 16l3 3M12 17v4"/>',
    planet: '<circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="10.5" ry="3.4" transform="rotate(-22 12 12)"/>',
    galaxy: '<circle cx="12" cy="12" r="2"/><path d="M12 4a8 8 0 0 1 8 8M12 20a8 8 0 0 1-8-8M4.5 7A9 9 0 0 1 17 5M19.5 17A9 9 0 0 1 7 19"/>',
    telescope: '<path d="M3 14l11-5.5 2 4L5 18z"/><path d="M14 8.5l4-2 2 4-4 2"/><path d="M10 16l-2.5 5M11.5 15.3L14 21"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    robot: '<rect x="5" y="8" width="14" height="11" rx="2.5"/><path d="M12 8V5"/><circle cx="12" cy="4" r="1.2"/><circle cx="9.5" cy="13" r="1.3"/><circle cx="14.5" cy="13" r="1.3"/><path d="M10 16.5h4M3 12v3M21 12v3"/>',
    puzzle: '<path d="M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z"/>',
    gamepad: '<path d="M6.5 8h11a4.5 4.5 0 0 1 4 6.5l-1 2a2.5 2.5 0 0 1-4.1.6L15 15.5H9l-1.4 1.6a2.5 2.5 0 0 1-4.1-.6l-1-2A4.5 4.5 0 0 1 6.5 8z"/><path d="M6.5 11.8h3M8 10.3v3"/><circle cx="15.5" cy="11" r=".9"/><circle cx="17.5" cy="13" r=".9"/>',
    belt: '<path d="M2 9h20v3.5H2z"/><rect x="9.5" y="7.5" width="5" height="6.5" rx="1"/><path d="M10.5 14l-2.5 7M13.5 14l2.5 7"/>',
    basketball: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3.5 3.5 3.5 9.3 0 12.8M18.4 5.6c-3.5 3.5-3.5 9.3 0 12.8"/>',
    soccer: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l3.2 2.3-1.2 3.8h-4l-1.2-3.8z"/><path d="M12 3v4.5M15.2 9.8l4.6-1.6M14 13.6l2.8 3.9M10 13.6l-2.8 3.9M8.8 9.8L4.2 8.2"/>',
    chess: '<path d="M7 21h10M8 21v-2h8v2"/><path d="M9 19c0-3 1.5-4.5 1.5-6.5L7 13l-1-2.5 5-5.5c3.5 0 6 3 6 8.5V19"/><circle cx="11" cy="8.5" r=".6"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7M8 10.5h5"/>',
    piano: '<rect x="3" y="6" width="18" height="12" rx="1.5"/><path d="M7.5 6v12M12 6v12M16.5 6v12"/><path d="M6.3 6h2.4v6.5H6.3zM10.8 6h2.4v6.5h-2.4zM15.3 6h2.4v6.5h-2.4z" fill="currentColor"/>',
    orb: '<circle cx="12" cy="12" r="6.5"/><path d="M12 8.6l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z"/><path d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.3 4.3l1.4 1.4M18.3 18.3l1.4 1.4M4.3 19.7l1.4-1.4M18.3 5.7l1.4-1.4"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/>',
    shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3z"/><path d="M9 12l2 2 4-4"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v3.5M9 21h6M10 17h4v4h-4z"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5 5-2z"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M12 17.5s-3-1.8-3-3.6a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.8-3 3.6-3 3.6z"/>',
    heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    flame: '<path d="M12 2c1 3 4 5 4 9a4 4 0 0 1-8 0c0-1.5.6-2.6 1.4-3.6C9.6 9 10 10 11 10.5 10.5 7 11 4.5 12 2z"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v9M9.5 9.3a2.6 2.2 0 0 1 2.5-1.3c1.5 0 2.7.8 2.7 2s-1.2 1.6-2.7 2-2.7.8-2.7 2 1.2 2 2.7 2a2.6 2.2 0 0 0 2.5-1.3"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.4"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1.3" fill="currentColor" stroke="none"/>'
  };
  const icon = (name, sw = 2.2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;

  // ---------- Hệ lên cấp: đai Karate (Bit đang đai nâu 1, sắp lên đai đen) ----------
  const BELTS = [
    { name: "Đai trắng", xp: 0, color: "#f2f2f2" },
    { name: "Đai vàng", xp: 400, color: "#ffd23f" },
    { name: "Đai cam", xp: 900, color: "#ff9147" },
    { name: "Đai xanh lá", xp: 1500, color: "#41d99b" },
    { name: "Đai xanh dương", xp: 2200, color: "#3fa7f5" },
    { name: "Đai nâu", xp: 3000, color: "#9a6435" },
    { name: "Đai đen", xp: 4000, color: "#161616" }
  ];
  const beltIndex = xp => BELTS.reduce((i, b, k) => (xp >= b.xp ? k : i), 0);

  // ---------- Âm thanh: nhạc nền 8-bit vũ trụ + hiệu ứng, tổng hợp bằng Web Audio (không cần file) ----------
  // Sound.setTrack("quest") đổi sang nhạc tươi/hào hứng (mặc định "space"). Sound.toggleMusic() / Sound.play("draw"|"flip"|"tick"|"go"|"charge"|"done"|"coin"|"level"|"pick"|"right"|"wrong")
  // Sound.duck(true) hạ nhạc khi cần nghe Bit nói. Nhạc chỉ bắt đầu sau 1 cú chạm (trình duyệt chặn autoplay).
  const Sound = (() => {
    let ctx = null, master, musicBus, sfxBus, leadBus, timer = null, step = 0, nextT = 0, musicOn = false, track = "space";
    let sfxOn = true; try { sfxOn = localStorage.getItem("bit.sfx") !== "0"; } catch (e) {}
    const ensure = () => {
      if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = .9; master.connect(ctx.destination);
      musicBus = ctx.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
      sfxBus = ctx.createGain(); sfxBus.gain.value = .55; sfxBus.connect(master);
      // bus giai điệu có echo nhẹ (dùng cho track "quest")
      leadBus = ctx.createGain(); leadBus.connect(musicBus);
      const dl = ctx.createDelay(1), fb = ctx.createGain(), lp = ctx.createBiquadFilter(), send = ctx.createGain();
      dl.delayTime.value = 60 / 112 * .75; fb.gain.value = .3; lp.type = "lowpass"; lp.frequency.value = 2600; send.gain.value = .35;
      leadBus.connect(send); send.connect(dl); dl.connect(lp); lp.connect(fb); fb.connect(dl); lp.connect(musicBus);
      return true;
    };
    const tone = (bus, type, f, t, dur, vol, glideTo, att) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t + dur);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + (att || .012));
      g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + .05);
    };
    const noise = (bus, t, dur, vol, from, to) => {
      const b = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = b; f.type = "bandpass"; f.Q.value = 1.2;
      f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      s.connect(f); f.connect(g); g.connect(bus); s.start(t);
    };
    const mf = n => 440 * Math.pow(2, (n - 69) / 12);
    const CH = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; // Am – F – C – G
    const BASS = [45, 41, 36, 43];
    const MEL = [76, null, 72, 74, 76, null, 79, null, 77, 76, null, 72, 74, null, 71, null];
    const SPB = 60 / 104 / 4;
    const sched = () => {
      while (nextT < ctx.currentTime + .15) {
        const bar = Math.floor(step / 16) % 4, s = step % 16, ch = CH[bar];
        if (s % 2 === 0) tone(musicBus, "triangle", mf(BASS[bar] + (s % 8 === 4 ? 12 : 0)), nextT, SPB * 1.8, .22);
        tone(musicBus, "square", mf(ch[s % 3] + 12), nextT, SPB * .7, .035);
        const m = MEL[(s + bar * 4) % 16];
        if (m && bar !== 3) tone(musicBus, "square", mf(m), nextT, SPB * 1.6, .045);
        if (s === 0 || s === 8) noise(musicBus, nextT, .08, .06, 900, 200);
        if (s === 4 || s === 12) noise(musicBus, nextT, .05, .05, 6000, 3000);
        nextT += SPB; step++;
      }
    };
    // ----- Track "quest" (28/10/2026, Duyên chê nhạc cũ đơn điệu): trưởng, ấm, 112 BPM, C–G–Am–F, 8 ô nhịp -----
    // bass nảy + pad mềm + arpeggio + giai điệu hook có echo + trống nhẹ (kick/clap/hat); nửa sau thêm hat dày để "lên" năng lượng.
    const QCH = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62], [53, 57, 60], [55, 59, 62]];
    const QROOT = [36, 43, 45, 41, 36, 43, 41, 43];
    const QMEL = [
      { 0: 76, 3: 79, 4: 84, 8: 83, 10: 79, 12: 76 }, { 0: 74, 3: 79, 4: 83, 8: 81, 10: 79, 12: 74 },
      { 0: 81, 2: 79, 4: 76, 8: 79, 10: 81, 12: 84 }, { 0: 81, 3: 84, 4: 81, 8: 77, 12: 79, 14: 81 },
      { 0: 76, 3: 79, 4: 84, 6: 86, 8: 84, 12: 79 }, { 0: 83, 2: 81, 4: 79, 8: 74, 10: 79, 12: 83 },
      { 0: 81, 2: 84, 4: 88, 8: 84, 10: 81, 12: 77 }, { 0: 79, 2: 83, 4: 86, 8: 83, 12: 79, 14: 74 }
    ];
    const SPQ = 60 / 112 / 4;
    const schedQuest = () => {
      while (nextT < ctx.currentTime + .15) {
        const bar = Math.floor(step / 16) % 8, s = step % 16, ch = QCH[bar], t = nextT;
        if (s === 0 || s === 6 || s === 8 || s === 14) tone(musicBus, "triangle", mf(QROOT[bar] + (s === 8 ? 7 : s === 14 ? 12 : 0)), t, SPQ * (s === 6 ? 1.2 : 1.8), .24);
        if (s === 0) ch.forEach(n => tone(musicBus, "sine", mf(n), t, SPQ * 15, .032, null, .35));
        if (s % 2 === 0) tone(musicBus, "triangle", mf(ch[[0, 1, 2, 1][(s / 2) % 4]]), t, SPQ * 1.6, .045);
        const m = QMEL[bar][s];
        if (m) { tone(leadBus, "triangle", mf(m), t, SPQ * 2.4, .11); tone(leadBus, "sine", mf(m + 12), t, SPQ * 1.6, .03); }
        if (s === 0 || s === 8 || (s === 10 && bar % 2 === 1)) tone(musicBus, "sine", 150, t, .2, .38, 42);
        if (s === 4 || s === 12) noise(musicBus, t, .11, .07, 2200, 1400);
        if (s % 2 === 1 || (bar >= 4 && s % 4 === 2)) noise(musicBus, t, .03, .035, 7500, 9000);
        nextT += SPQ; step++;
      }
    };
    const SFX = {
      draw: t => { noise(sfxBus, t, .35, .35, 400, 5000); [72, 76, 79, 84].forEach((n, i) => tone(sfxBus, "square", mf(n), t + .18 + i * .06, .18, .12)); },
      flip: t => { noise(sfxBus, t, .12, .25, 2000, 800); tone(sfxBus, "triangle", 660, t, .1, .15, 990); },
      tick: t => tone(sfxBus, "square", 1200, t, .05, .09),
      go: t => { [60, 64, 67, 72].forEach((n, i) => tone(sfxBus, "square", mf(n), t + i * .07, .22, .14)); tone(sfxBus, "sawtooth", 220, t, .5, .08, 880); },
      charge: t => tone(sfxBus, "sine", 180, t, 1.2, .08, 420),
      done: t => [67, 72, 76, 79, 84].forEach((n, i) => tone(sfxBus, "square", mf(n), t + i * .09, .3, .13)),
      coin: t => { tone(sfxBus, "square", mf(83), t, .08, .14); tone(sfxBus, "square", mf(88), t + .08, .35, .14); },
      level: t => { [60, 64, 67, 72, 67, 72, 76, 84].forEach((n, i) => tone(sfxBus, i % 2 ? "square" : "triangle", mf(n), t + i * .11, .35, .15)); noise(sfxBus, t + .9, .6, .2, 8000, 1500); },
      pick: t => tone(sfxBus, "triangle", 880, t, .06, .1),
      right: t => { tone(sfxBus, "square", mf(76), t, .1, .13); tone(sfxBus, "square", mf(84), t + .09, .25, .13); },
      wrong: t => { tone(sfxBus, "sawtooth", 220, t, .25, .1, 140); }
    };
    return {
      get musicOn() { return musicOn; }, get sfxOn() { return sfxOn; },
      toggleMusic() {
        if (!ensure()) return false; musicOn = !musicOn; const now = ctx.currentTime;
        musicBus.gain.cancelScheduledValues(now);
        if (musicOn) { nextT = now + .05; if (!timer) timer = setInterval(() => (track === "quest" ? schedQuest() : sched()), 40); musicBus.gain.linearRampToValueAtTime(.55, now + .6); }
        else { musicBus.gain.linearRampToValueAtTime(0, now + .4); setTimeout(() => { if (!musicOn) { clearInterval(timer); timer = null; } }, 500); }
        return musicOn;
      },
      get track() { return track; },
      // setTrack("space") = nhạc cũ (mặc định, các game cũ giữ nguyên); setTrack("quest") = nhạc tươi, nhiều năng lượng hơn
      setTrack(name) { if (name !== "space" && name !== "quest") return; track = name; step = 0; if (ctx) nextT = ctx.currentTime + .05; },
      toggleSfx() { sfxOn = !sfxOn; try { localStorage.setItem("bit.sfx", sfxOn ? "1" : "0"); } catch (e) {} return sfxOn; },
      duck(on) { if (!ctx || !musicOn) return; musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.linearRampToValueAtTime(on ? .12 : .55, ctx.currentTime + .5); },
      play(name) { if (!sfxOn || !SFX[name] || !ensure()) return; SFX[name](ctx.currentTime); }
    };
  })();

  // ---------- Phát sáng/gradient (kỹ thuật thể hiện màu — chốt 30/9/2026, mở rộng 1/10/2026) ----------
  // Trước 30/9, các game chỉ lấy MÃ MÀU từ PALETTE ra tô phẳng (viền/chữ), bỏ qua kỹ thuật
  // gradient+glow ("Quy tắc phối" #3 ở wiki/khai-niem/bit-ho-so-ca-nhan-hoa.md) — kết quả là game
  // Bit trông đơn điệu hơn hẳn game Bool (nền/thẻ/nút của Bool luôn dùng gradient nhiều lớp + glow
  // theo màu). Các hàm dưới đây đóng gói đúng kỹ thuật đó để không phải tự chế lại mỗi lần.
  //
  // LƯU Ý (1/10/2026, sau khi game "Ngân Hàng Vũ Trụ" bị chê "mờ, đau mắt" dù đã dùng bộ này):
  // - `spaceGlowBg` chỉ nên truyền TỐI ĐA 2 màu — 3 màu bão hoà chồng lên nhau (đặc biệt đỏ+xanh
  //   dương) tạo vùng lem nhem tím/nâu đục giữa màn hình, gây rối mắt thay vì đẹp.
  // - Bản thân bộ này KHÔNG tự đảm bảo độ "sắc nét" như game Speed Rounds #1 — Speed Rounds thực ra
  //   KHÔNG dùng bộ này (kiểm chứng bằng grep, 0 kết quả `BitKit`); PALETTE chỉ trích lại đúng vài mã
  //   màu hex từ Speed Rounds, còn 3 kỹ thuật khiến nó sắc nét (tiêu đề có glow, thẻ là khối màu rực
  //   thay vì icon nhỏ trên nền tối, nút có viền bóng đặc "bệ 3D") chưa từng được đúc vào đây tới nay
  //   — `btnLedge` dưới đây bắt đầu vá lỗ hổng đó cho phần nút; tiêu đề dùng thẳng CSS
  //   `color:var(--gold);text-shadow:0 3px 0 var(--flame-soft),0 0 24px rgba(255,201,64,.4)` (không
  //   cần hàm riêng vì vàng luôn là màu nhấn chung, không đổi theo game).
  const hexA = (hex, a) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  };
  // box-shadow phát sáng quanh 1 thẻ/nút theo đúng màu accent của nhóm/chủ đề đó.
  const glowShadow = (hex, a = .45, blur = 26, spread = -6) => `0 0 ${blur}px ${spread}px ${hexA(hex, a)}`;
  // box-shadow "bệ 3D" cho nút chính (viền bóng đặc bên dưới + glow mờ nhẹ bên ngoài) — glow mờ một
  // mình trông "nhòe", phải có viền bóng đặc (kiểu Speed Rounds #1) thì nút mới sắc nét, chắc tay.
  const btnLedge = (hex, glowA = .35) => `0 4px 0 color-mix(in srgb, ${hex} 65%, black), ${glowShadow(hex, glowA, 18, -2)}`;
  // nền trang nhiều lớp radial-gradient mờ (khuyến nghị tối đa 2 màu, xem lưu ý ở trên) phủ lên
  // PALETTE.ground — dùng ở body{background:...}.
  const spaceGlowBg = (colors = [PALETTE.gold, PALETTE.blue]) => {
    const spots = [[85, -10], [-10, 15], [50, 110]];
    return colors.slice(0, 3)
      .map((c, i) => `radial-gradient(60vw 60vw at ${spots[i][0]}% ${spots[i][1]}%, ${hexA(c, .16)}, transparent 60%)`)
      .concat([PALETTE.ground]).join(",\n      ");
  };

  // ---------- Pháo sáng (canvas) ----------
  // Cần 1 <canvas id="fx"> cố định phủ màn hình (pointer-events:none). BitKit.burst(x, y, [màu...], n)
  function makeBurst(canvasId = "fx") {
    const fx = document.getElementById(canvasId); if (!fx) return () => {};
    const g = fx.getContext("2d"); let parts = [], raf = null;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = () => { fx.width = innerWidth * devicePixelRatio; fx.height = innerHeight * devicePixelRatio; };
    size(); addEventListener("resize", size);
    const loop = () => {
      const d = devicePixelRatio; g.clearRect(0, 0, fx.width, fx.height);
      parts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += .22; p.vx *= .985; p.life -= .016;
        g.globalAlpha = Math.max(0, p.life); g.fillStyle = p.c;
        if (p.star) { g.save(); g.translate(p.x * d, p.y * d); g.rotate(p.life * 6); g.beginPath();
          for (let k = 0; k < 10; k++) { const r = (k % 2 ? p.r : p.r * 2.3) * d, a = k * Math.PI / 5; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
          g.closePath(); g.fill(); g.restore(); }
        else { g.beginPath(); g.arc(p.x * d, p.y * d, p.r * d, 0, Math.PI * 2); g.fill(); }
      });
      parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 40);
      raf = parts.length ? requestAnimationFrame(loop) : (g.clearRect(0, 0, fx.width, fx.height), null);
    };
    return (x, y, colors = [PALETTE.gold, "#fff"], n = 60) => {
      if (reduced) return;
      for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, s = 3 + Math.random() * 7;
        parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3, life: 1, c: colors[i % colors.length], r: 2 + Math.random() * 4, star: Math.random() < .35 }); }
      if (!raf) raf = requestAnimationFrame(loop);
    };
  }

  window.BitKit = { PALETTE, FONTS, ICONS, icon, BELTS, beltIndex, Sound, makeBurst, hexA, glowShadow, btnLedge, spaceGlowBg };
})();
