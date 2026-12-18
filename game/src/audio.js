export function createAudio() {
  let muted = false;
  let context = null;

  return {
    toggle() {
      muted = !muted;
      return muted;
    },
    play(type = 'deal') {
      if (muted) return;
      try {
        context ??= new AudioContext();
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.frequency.value = type === 'win' ? 880 : type === 'dump' ? 105 : 440;
        gain.gain.value = 0.035;
        oscillator.start();
        oscillator.stop(context.currentTime + 0.12);
      } catch {
        // Audio is optional in browsers that block sound before a user gesture.
      }
    },
  };
}
