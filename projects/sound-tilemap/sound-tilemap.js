/**
 * AudioTilemap — Minimal 8-Tile Procedural Web Audio Kit (Zero Audio Samples)
 *
 * A single cohesive tactile material world (wood-polymer transient x warm sine body)
 * locked to C major pentatonic so rapid interactions never clash harmonically.
 *
 * Edit `SCALE` or `TILES` below to re-tune the entire palette in one place.
 */
(function (globalScope) {
  "use strict";

  const SCALE = {
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    G5: 783.99,
    A5: 880.0
  };

  const DEFAULTS = {
    masterGain: 0.85,
    pitchVariance: 0.04,
    warmthCutoffHz: 3600
  };

  const TILES = [
    {
      id: "tick",
      key: "1",
      label: "Tick",
      role: "Focus & Scrubbing",
      budgetMs: 18,
      duration: 0.055,
      recipe: "1.8–3.2 kHz wood-polymer transient + subtle 480 Hz weight, stereo-pannable"
    },
    {
      id: "tap",
      key: "2",
      label: "Tap",
      role: "Primary Press",
      budgetMs: 48,
      duration: 0.09,
      recipe: "Tight 2.1 kHz contact transient + 380→255 Hz pitch-drop body"
    },
    {
      id: "toggle_on",
      key: "3",
      label: "Toggle On",
      role: "State Enabled",
      budgetMs: 60,
      duration: 0.11,
      recipe: "Crisp rising interval (C5 → E5) with open warm low-pass"
    },
    {
      id: "toggle_off",
      key: "4",
      label: "Toggle Off",
      role: "State Disabled",
      budgetMs: 60,
      duration: 0.11,
      recipe: "Acoustic mirror (D5 → A4) filtered darker for closure"
    },
    {
      id: "brush",
      key: "5",
      label: "Brush",
      role: "Drawer & Page Shift",
      budgetMs: 115,
      duration: 0.16,
      recipe: "Unpitched cotton-paper noise swept through 1100→2400→950 Hz bandpass"
    },
    {
      id: "confirm",
      key: "6",
      label: "Confirm",
      role: "Submit & Success",
      budgetMs: 240,
      duration: 0.34,
      recipe: "Rounded C5 → G5 fifth dyad with soft mallet onset"
    },
    {
      id: "dismiss",
      key: "7",
      label: "Dismiss",
      role: "Back & Cancel",
      budgetMs: 85,
      duration: 0.14,
      recipe: "Descending minor third (E5 → C5), matte non-punitive release"
    },
    {
      id: "nudge",
      key: "8",
      label: "Nudge",
      role: "Boundary & Guard",
      budgetMs: 115,
      duration: 0.18,
      recipe: "Warm 195→138 Hz double wood knock instead of harsh error buzzers"
    }
  ];

  let liveCtx = null;
  let liveAnalyser = null;

  function ensureLiveGraph() {
    if (!liveCtx) {
      const Ctor = globalScope.AudioContext || globalScope.webkitAudioContext;
      liveCtx = new Ctor();
      liveAnalyser = liveCtx.createAnalyser();
      liveAnalyser.fftSize = 1024;
      liveAnalyser.smoothingTimeConstant = 0.72;
      liveAnalyser.connect(liveCtx.destination);
    }
    if (liveCtx.state === "suspended") {
      liveCtx.resume();
    }
    return { ctx: liveCtx, out: liveAnalyser };
  }

  function makeNoiseBuffer(ctx, seconds) {
    const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < length; i++) {
      ch[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  function connectPanningChain(ctx, destination, pan, gainValue, cutoffHz, startTime) {
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.setValueAtTime(cutoffHz || DEFAULTS.warmthCutoffHz, startTime);
    lowpass.Q.setValueAtTime(0.7, startTime);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(gainValue == null ? DEFAULTS.masterGain : gainValue, startTime);

    if (typeof ctx.createStereoPanner === "function") {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(Math.max(-1, Math.min(1, pan || 0)), startTime);
      lowpass.connect(masterGain);
      masterGain.connect(panner);
      panner.connect(destination);
    } else {
      lowpass.connect(masterGain);
      masterGain.connect(destination);
    }
    return lowpass;
  }

  function addTransientClick(ctx, target, t0, freqHz, qVal, amp, decaySec) {
    const src = ctx.createBufferSource();
    src.buffer = makeNoiseBuffer(ctx, decaySec + 0.02);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(freqHz, t0);
    bp.Q.setValueAtTime(qVal, t0);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(amp, t0 + 0.0015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + decaySec);

    src.connect(bp);
    bp.connect(g);
    g.connect(target);
    src.start(t0);
    src.stop(t0 + decaySec + 0.01);
  }

  function scheduleTile(ctx, destination, tileId, opts, startTime) {
    const options = opts || {};
    const t0 = startTime;
    const jitter = options.vary ? 1 + (Math.random() * 2 - 1) * DEFAULTS.pitchVariance : 1;
    const p = (options.pitch || 1) * jitter;
    const pan = options.pan || 0;
    const gain = options.gain == null ? DEFAULTS.masterGain : options.gain;

    if (tileId === "tick") {
      const bus = connectPanningChain(ctx, destination, pan, gain, 4200, t0);
      addTransientClick(ctx, bus, t0, 2400 * p, 2.4, 0.42, 0.014);
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520 * p, t0);
      osc.frequency.exponentialRampToValueAtTime(360 * p, t0 + 0.016);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.28, t0 + 0.0015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.018);
      osc.connect(g);
      g.connect(bus);
      osc.start(t0);
      osc.stop(t0 + 0.025);
      return 0.04;
    }

    if (tileId === "tap") {
      const bus = connectPanningChain(ctx, destination, pan, gain, 3600, t0);
      addTransientClick(ctx, bus, t0, 2100 * p, 2.0, 0.38, 0.016);
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(380 * p, t0);
      osc.frequency.exponentialRampToValueAtTime(255 * p, t0 + 0.036);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.55, t0 + 0.0025);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.048);
      osc.connect(g);
      g.connect(bus);
      osc.start(t0);
      osc.stop(t0 + 0.06);
      return 0.075;
    }

    if (tileId === "toggle_on") {
      const bus = connectPanningChain(ctx, destination, pan, gain, 4200, t0);
      addTransientClick(ctx, bus, t0, 2300 * p, 2.2, 0.22, 0.012);
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(SCALE.C5 * p, t0);
      osc.frequency.exponentialRampToValueAtTime(SCALE.E5 * p, t0 + 0.042);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.46, t0 + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.062);
      osc.connect(g);
      g.connect(bus);
      osc.start(t0);
      osc.stop(t0 + 0.08);
      return 0.09;
    }

    if (tileId === "toggle_off") {
      const bus = connectPanningChain(ctx, destination, pan, gain, 2200, t0);
      addTransientClick(ctx, bus, t0, 1500 * p, 1.8, 0.16, 0.012);
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(SCALE.D5 * p, t0);
      osc.frequency.exponentialRampToValueAtTime((SCALE.A5 / 2) * p, t0 + 0.046);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.42, t0 + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.062);
      osc.connect(g);
      g.connect(bus);
      osc.start(t0);
      osc.stop(t0 + 0.08);
      return 0.09;
    }

    if (tileId === "brush") {
      const bus = connectPanningChain(ctx, destination, pan, gain, 3400, t0);
      const dur = 0.115;
      const src = ctx.createBufferSource();
      src.buffer = makeNoiseBuffer(ctx, dur + 0.03);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.setValueAtTime(2.0, t0);
      bp.frequency.setValueAtTime(1100 * p, t0);
      bp.frequency.exponentialRampToValueAtTime(2400 * p, t0 + dur * 0.45);
      bp.frequency.exponentialRampToValueAtTime(950 * p, t0 + dur);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.32, t0 + 0.016);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(bp);
      bp.connect(g);
      g.connect(bus);
      src.start(t0);
      src.stop(t0 + dur + 0.02);
      return dur + 0.03;
    }

    if (tileId === "confirm") {
      const bus = connectPanningChain(ctx, destination, pan, gain, 3200, t0);
      const notes = [
        { off: 0.0, freq: SCALE.C5 * p, amp: 0.42, dec: 0.17 },
        { off: 0.075, freq: SCALE.G5 * p, amp: 0.38, dec: 0.21 }
      ];
      notes.forEach((n) => {
        const nt = t0 + n.off;
        addTransientClick(ctx, bus, nt, 1850 * p, 2.2, 0.16, 0.008);
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(n.freq, nt);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, nt);
        g.gain.linearRampToValueAtTime(n.amp, nt + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, nt + n.dec);
        osc.connect(g);
        g.connect(bus);
        osc.start(nt);
        osc.stop(nt + n.dec + 0.02);
      });
      return 0.31;
    }

    if (tileId === "dismiss") {
      const bus = connectPanningChain(ctx, destination, pan, gain, 2100, t0);
      addTransientClick(ctx, bus, t0, 1400 * p, 1.8, 0.12, 0.01);
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(SCALE.E5 * p, t0);
      osc.frequency.exponentialRampToValueAtTime(SCALE.C5 * p, t0 + 0.068);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.36, t0 + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.088);
      osc.connect(g);
      g.connect(bus);
      osc.start(t0);
      osc.stop(t0 + 0.10);
      return 0.11;
    }

    // nudge: warm double wood knock for boundaries / validation
    const bus = connectPanningChain(ctx, destination, pan, gain, 1400, t0);
    [
      { off: 0.0, f0: 195 * p, f1: 138 * p, amp: 0.44 },
      { off: 0.055, f0: 175 * p, f1: 126 * p, amp: 0.28 }
    ].forEach((k) => {
      const kt = t0 + k.off;
      addTransientClick(ctx, bus, kt, 720 * p, 1.5, 0.18, 0.01);
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(k.f0, kt);
      osc.frequency.exponentialRampToValueAtTime(k.f1, kt + 0.045);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, kt);
      g.gain.linearRampToValueAtTime(k.amp, kt + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, kt + 0.065);
      osc.connect(g);
      g.connect(bus);
      osc.start(kt);
      osc.stop(kt + 0.08);
    });
    return 0.15;
  }

  function playTile(tileId, opts) {
    const { ctx, out } = ensureLiveGraph();
    scheduleTile(ctx, out, tileId, opts, ctx.currentTime + 0.004);
  }

  /**
   * Maps normalized contact size (0 = sharp fingertip, 1 = broad thumb)
   * and horizontal stereo position (-1..+1) to pitch and resonance.
   */
  function playResonanceTap(areaNorm, pan) {
    const { ctx, out } = ensureLiveGraph();
    const t0 = ctx.currentTime + 0.004;
    const s = Math.max(0, Math.min(1, areaNorm || 0));
    const baseFreq = 920 - s * 560;
    const endFreq = baseFreq * (1.28 - s * 0.48);
    const bus = connectPanningChain(ctx, out, pan || 0, DEFAULTS.masterGain, 3400 - s * 1400, t0);

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(baseFreq, t0);
    osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + 0.055);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.48, t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.085);
    osc.connect(g);
    g.connect(bus);
    osc.start(t0);
    osc.stop(t0 + 0.10);
  }

  function encodeWavMono16(audioBuffer) {
    const samples = audioBuffer.getChannelData(0);
    const sampleRate = audioBuffer.sampleRate;
    const dataBytes = samples.length * 2;
    const buffer = new ArrayBuffer(44 + dataBytes);
    const view = new DataView(buffer);

    function writeAscii(offset, str) {
      for (let i = 0; i < str.length; i++) {
        view.setUint8(offset + i, str.charCodeAt(i));
      }
    }

    writeAscii(0, "RIFF");
    view.setUint32(4, 36 + dataBytes, true);
    writeAscii(8, "WAVE");
    writeAscii(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeAscii(36, "data");
    view.setUint32(40, dataBytes, true);

    let offset = 44;
    for (let i = 0; i < samples.length; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
    return new Uint8Array(buffer);
  }

  async function renderTileToWavBytes(tileId, opts) {
    const tile = TILES.find((t) => t.id === tileId) || TILES[0];
    const sampleRate = 44100;
    const totalSec = Math.max(0.18, tile.duration + 0.08);
    const OfflineCtor = globalScope.OfflineAudioContext || globalScope.webkitOfflineAudioContext;
    const offline = new OfflineCtor(1, Math.ceil(sampleRate * totalSec), sampleRate);
    scheduleTile(offline, offline.destination, tile.id, opts || {}, 0.01);
    const rendered = await offline.startRendering();
    return encodeWavMono16(rendered);
  }

  function getAnalyser() {
    return liveAnalyser;
  }

  const api = {
    SCALE,
    DEFAULTS,
    TILES,
    playTile,
    playResonanceTap,
    renderTileToWavBytes,
    getAnalyser
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  globalScope.AudioTilemap = api;
})(typeof window !== "undefined" ? window : globalThis);
