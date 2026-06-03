// Web Audio API 基于纯代码合成的极简解压音效库

let audioCtx = null;

// 惰性初始化 AudioContext 以符合浏览器安全策略
function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// 🫧 水滴气泡音 (Pop)
// 特点：极短的指数级频率下降，模拟水泡破裂
export const playPop = () => {
  try {
    const ctx = getAudioContext();
    const t = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    // 采用正弦波产生圆润的声音
    osc.type = 'sine';
    
    // 频率从 800Hz 快速降到 400Hz
    osc.frequency.setValueAtTime(800, t);
    osc.frequency.exponentialRampToValueAtTime(400, t + 0.05);
    
    // 音量包络：快速上升后迅速衰减
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.5, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.1);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(t);
    osc.stop(t + 0.1);
  } catch (e) {
    console.warn("Audio not supported or disabled");
  }
};

// 🎛️ 机械键盘青轴音 (Switch)
// 特点：短促的高频+低频混合，模拟机械开关的清脆咔哒声
export const playSwitch = () => {
  try {
    const ctx = getAudioContext();
    const t = ctx.currentTime;
    
    // 使用三角波模拟略带金属感的干脆声
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    
    // 极快的频率抖动
    osc.frequency.setValueAtTime(600, t);
    osc.frequency.linearRampToValueAtTime(300, t + 0.02);
    
    // 极短促的音量包络
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.3, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.03);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(t);
    osc.stop(t + 0.04);
  } catch (e) {
    console.warn("Audio not supported or disabled");
  }
};

// 🌌 深空低频回波 (Deep)
// 特点：低频正弦波，缓慢释放，模拟穿梭感和空灵感
export const playDeep = () => {
  try {
    const ctx = getAudioContext();
    const t = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    
    // 极低的下潜频率
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.exponentialRampToValueAtTime(50, t + 0.4);
    
    // 舒缓的音量包络
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.4, t + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.5);
    
    // 加一点低通滤波增加闷感
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 400;
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(t);
    osc.stop(t + 0.5);
  } catch (e) {
    console.warn("Audio not supported or disabled");
  }
};

// 🎹 3秒启动钢琴音效 (Intro Piano)
// 特点：合成钢琴的和弦琶音，带有长混响和优美的衰减
export const playIntroPiano = () => {
  try {
    const ctx = getAudioContext();
    const t = ctx.currentTime;
    
    // C Major 9th chord frequencies (C4, E4, G4, B4, D5)
    const frequencies = [261.63, 329.63, 392.00, 493.88, 587.33];
    
    frequencies.forEach((freq, index) => {
      // Create a bit of delay for arpeggio effect
      const noteTime = t + index * 0.15;
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      // Mix sine and triangle for a piano-like timbre
      osc.type = 'triangle';
      osc.frequency.value = freq;
      
      // Piano envelope: sharp attack, fast initial decay, slow release
      gain.gain.setValueAtTime(0, noteTime);
      gain.gain.linearRampToValueAtTime(0.3, noteTime + 0.02); // attack
      gain.gain.exponentialRampToValueAtTime(0.05, noteTime + 0.5); // decay
      gain.gain.exponentialRampToValueAtTime(0.001, noteTime + 3.0); // release
      
      // Simple lowpass filter to make it softer
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2000, noteTime);
      filter.frequency.exponentialRampToValueAtTime(400, noteTime + 2.0);
      
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(noteTime);
      osc.stop(noteTime + 3.5);
    });
  } catch (e) {
    console.warn("Audio not supported or disabled", e);
  }
};
