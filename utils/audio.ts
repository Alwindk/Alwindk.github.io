// Create a single AudioContext instance to be reused.
// We check for window existence for server-side rendering safety, though not strictly needed here.
const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

/**
 * Plays a simple sound with a given frequency and duration.
 * @param frequency - The frequency of the tone in Hertz.
 * @param duration - The duration of the sound in seconds.
 * @param type - The type of waveform for the oscillator.
 */
function playSound(frequency: number, duration: number, type: OscillatorType = 'sine') {
  if (!audioContext || audioContext.state === 'suspended') {
    audioContext?.resume();
  }
  if (!audioContext) return;


  // Create an oscillator node to generate the sound wave
  const oscillator = audioContext.createOscillator();
  // Create a gain node to control the volume
  const gainNode = audioContext.createGain();

  // Connect the nodes: oscillator -> gain -> destination (speakers)
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  // Set the sound properties
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);

  // Control the volume to create a fade-out effect, preventing a "click" sound
  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime); // Start with a gentle volume
  gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);

  // Start the sound now and stop it after the specified duration
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}

/**
 * Plays a pleasant, rising two-tone sound for a correct answer.
 */
export const playCorrectSound = () => {
    // Play the first tone
    playSound(600, 0.1, 'sine');
    // Play a second, higher tone shortly after for a "success" chime effect
    setTimeout(() => playSound(900, 0.1, 'sine'), 50);
};

/**
 * Plays a lower, descending tone for an incorrect answer.
 */
export const playIncorrectSound = () => {
    playSound(300, 0.2, 'square');
};
