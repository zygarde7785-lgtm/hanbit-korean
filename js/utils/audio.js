// Korean Pronunciation Engine using Web Speech API (ko-KR)
import { loadState } from './storage.js';

let voicesCache = [];

function refreshVoices() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  voicesCache = window.speechSynthesis.getVoices() || [];
  return voicesCache;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    refreshVoices();
  };
}

export function getKoreanVoices() {
  const all = voicesCache.length ? voicesCache : refreshVoices();
  return all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('ko'));
}

export function hasKoreanTTS() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speakKorean(text, rateOverride = null) {
  if (!text) return false;
  if (!hasKoreanTTS()) return false;

  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const state = loadState();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    utter.rate = rateOverride ?? state.settings.audioRate ?? 0.9;
    utter.pitch = 1.0;

    const koVoices = getKoreanVoices();
    if (koVoices.length > 0) {
      const preferred =
        koVoices.find((v) => v.voiceURI === state.settings.selectedVoiceURI) ||
        koVoices.find((v) => /google|yuna|sora|natural|neural/i.test(v.name)) ||
        koVoices[0];
      if (preferred) utter.voice = preferred;
    }

    synth.speak(utter);
    return true;
  } catch (err) {
    console.warn('Speech synthesis error:', err);
    return false;
  }
}

export function stopSpeaking() {
  if (hasKoreanTTS()) {
    window.speechSynthesis.cancel();
  }
}
