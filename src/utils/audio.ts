// Web Audio API sound effects + Strict Slovak Web Speech API voice helper

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.14
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = ctx.currentTime + delay;

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  } catch {
    // Graceful fallback
  }
}

export function playPopSound(enabled = true) {
  if (!enabled) return;
  playTone(540, 0.09, 'triangle', 0, 0.12);
}

export function playBalloonPopSound(enabled = true) {
  if (!enabled) return;
  playTone(720, 0.07, 'sine', 0, 0.16);
  playTone(960, 0.11, 'triangle', 0.04, 0.14);
}

export function playSuccessSound(enabled = true) {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0, 0.15);
  playTone(659.25, 0.14, 'triangle', 0.09, 0.15);
  playTone(783.99, 0.24, 'triangle', 0.18, 0.16);
}

export function playCoinSound(enabled = true) {
  if (!enabled) return;
  playTone(987.77, 0.1, 'sine', 0, 0.12);
  playTone(1318.51, 0.22, 'sine', 0.08, 0.14);
}

export function playGentleNudgeSound(enabled = true) {
  if (!enabled) return;
  playTone(330, 0.16, 'sine', 0, 0.1);
  playTone(293.66, 0.2, 'sine', 0.12, 0.09);
}

export function playCelebrationSound(enabled = true) {
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.22, 'triangle', idx * 0.1, 0.16);
  });
}

let activeUtterance: SpeechSynthesisUtterance | null = null;

export function stopSpeaking() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    activeUtterance = null;
  } catch {
    // ignore
  }
}

function findSlovakVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  // Prísne iba slovenský hlas (sk / sk-SK), nikdy nie český ani anglický
  const slovakVoices = voices.filter((v) => {
    const lang = v.lang.toLowerCase();
    return lang === 'sk' || lang.startsWith('sk-') || lang.startsWith('sk_');
  });

  if (slovakVoices.length === 0) return undefined;

  // Preferuj príjemný ženský slovenský hlas, ak je dostupný
  const preferredFemale = slovakVoices.find((v) =>
    /laura|zuzana|jana|viktoria|elena|katka|maria|female/i.test(v.name)
  );
  return preferredFemale || slovakVoices[0];
}

export function hasNativeSlovakVoice(): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  return Boolean(findSlovakVoice(window.speechSynthesis.getVoices()));
}

export function speakSlovak(text: string, enabled = true, rate = 0.88) {
  if (!enabled) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices();
    const skVoice = findSlovakVoice(voices);

    // Ak prehliadač má nahrané iba cudzie hlasy (anglické/české) bez slovenského hlasu,
    // nepoužijeme cudzí hlas; ak hlasy ešte nie sú načítané (prvý štart) alebo existuje SK hlas, prehráme v slovenčine.
    if (voices.length > 0 && !skVoice) {
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'sk-SK';
    utterance.rate = rate;
    utterance.pitch = 1.08;
    if (skVoice) {
      utterance.voice = skVoice;
    }
    activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Graceful fallback if speech synthesis fails
  }
}

export function speakLetterSound(hlaska: string, enabled = true) {
  speakSlovak(hlaska, enabled, 0.8);
}

export function speakLetterNameAndWord(letterName: string, hlaska: string, word: string, enabled = true) {
  speakSlovak(`Písmeno ${letterName}, hláska ${hlaska}, ako ${word}.`, enabled, 0.86);
}
