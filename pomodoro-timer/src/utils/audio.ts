let audioCtx: AudioContext | null = null;

export const playBeep = () => {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    // Ensure the audio context is resumed (browsers often require user interaction)
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    // Nice double beep effect
    oscillator.type = 'sine';
    
    // First beep
    oscillator.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
    
    // Second beep
    oscillator.frequency.setValueAtTime(880, audioCtx.currentTime + 0.25);
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime + 0.24);
    gainNode.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + 0.27);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
    
    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + 0.6);
  } catch (error) {
    console.error('Audio playback failed', error);
  }
};
