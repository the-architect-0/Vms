document.addEventListener('DOMContentLoaded', function() {
            // Audio context
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            const audioContext = new AudioContext();
            
            // Instrument switching
            const instrumentBtns = document.querySelectorAll('.instrument-btn');
            const instrumentContainers = document.querySelectorAll('.instrument-container');
            
            instrumentBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const instrument = btn.dataset.instrument;
                    
                    // Update active button
                    instrumentBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    // Show selected instrument
                    instrumentContainers.forEach(container => {
                        container.style.display = 'none';
                    });
                    document.getElementById(instrument).style.display = 'block';
                });
            });
            
            // Piano functionality
            const pianoKeys = document.querySelectorAll('.white-key, .black-key');
            
            pianoKeys.forEach(key => {
                key.addEventListener('mousedown', () => playPianoNote(key.dataset.note));
                key.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    playPianoNote(key.dataset.note);
                });
            });
            
            // Drum functionality
            const drumPads = document.querySelectorAll('.drum-pad');
            
            drumPads.forEach(pad => {
                pad.addEventListener('mousedown', () => playDrumSound(pad.dataset.sound));
                pad.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    playDrumSound(pad.dataset.sound);
                });
            });
            
            // Guitar functionality
            const guitarStrings = document.querySelectorAll('.guitar-string');
            
            guitarStrings.forEach(string => {
                string.addEventListener('mousedown', () => playGuitarNote(string.dataset.note));
                string.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    playGuitarNote(string.dataset.note);
                });
            });
            
            // Keyboard support
            document.addEventListener('keydown', (e) => {
                // Piano keys
                if (e.key === 'a' || e.key === 'A') playPianoNote('C');
                if (e.key === 'w' || e.key === 'W') playPianoNote('C#');
                if (e.key === 's' || e.key === 'S') playPianoNote('D');
                if (e.key === 'e' || e.key === 'E') playPianoNote('D#');
                if (e.key === 'd' || e.key === 'D') playPianoNote('E');
                if (e.key === 'f' || e.key === 'F') playPianoNote('F');
                if (e.key === 't' || e.key === 'T') playPianoNote('F#');
                if (e.key === 'g' || e.key === 'G') playPianoNote('G');
                if (e.key === 'y' || e.key === 'Y') playPianoNote('G#');
                if (e.key === 'h' || e.key === 'H') playPianoNote('A');
                if (e.key === 'u' || e.key === 'U') playPianoNote('A#');
                if (e.key === 'j' || e.key === 'J') playPianoNote('B');
                if (e.key === 'z' || e.key === 'Z') playPianoNote('Z#');
                
                // Drum pads
                if (e.key === '1') playDrumSound('kick');
                if (e.key === '2') playDrumSound('snare');
                if (e.key === '3') playDrumSound('hihat');
                if (e.key === '4') playDrumSound('clap');
                if (e.key === '5') playDrumSound('tom1');
                if (e.key === '6') playDrumSound('tom2');
                if (e.key === '7') playDrumSound('cymbal');
                if (e.key === '8') playDrumSound('crash');
            });
            
            // Function to play piano notes
            function playPianoNote(note) {
                // Find the frequency for the note
                const frequencies = {
                    'C': 261.63,
                    'C#': 277.18,
                    'D': 293.66,
                    'D#': 311.13,
                    'E': 329.63,
                    'F': 349.23,
                    'F#': 369.99,
                    'G': 392.00,
                    'G#': 415.30,
                    'A': 440.00,
                    'A#': 466.16,
                    'B': 493.88,
                    'Z#': 370.86,
                };
                
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                
                osc.type = 'sine';
                osc.frequency.value = frequencies[note];
                
                gain.gain.setValueAtTime(0.5, audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1);
                
                osc.connect(gain);
                gain.connect(audioContext.destination);
                
                osc.start();
                osc.stop(audioContext.currentTime + 1);
                
                // Visual feedback
                const key = document.querySelector(`[data-note="${note}"]`);
                key.classList.add('active');
                setTimeout(() => key.classList.remove('active'), 100);
            }
            
            // Function to play drum sounds
            function playDrumSound(sound) {
                // Create noise for drum sounds
                const bufferSize = 2 * audioContext.sampleRate;
                const noiseBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
                const output = noiseBuffer.getChannelData(0);
                
                for (let i = 0; i < bufferSize; i++) {
                    output[i] = Math.random() * 2 - 1;
                }
                
                const noise = audioContext.createBufferSource();
                noise.buffer = noiseBuffer;
                
                const filter = audioContext.createBiquadFilter();
                
                // Different filters for different drums
                if (sound === 'kick') {
                    filter.type = 'lowpass';
                    filter.frequency.value = 200;
                } else if (sound === 'snare') {
                    filter.type = 'bandpass';
                    filter.frequency.value = 1000;
                } else if (sound === 'hihat') {
                    filter.type = 'highpass';
                    filter.frequency.value = 5000;
                } else {
                    filter.type = 'peaking';
                    filter.frequency.value = 1000;
                }
                
                const gain = audioContext.createGain();
                gain.gain.setValueAtTime(0.5, audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);
                
                noise.connect(filter);
                filter.connect(gain);
                gain.connect(audioContext.destination);
                
                noise.start();
                noise.stop(audioContext.currentTime + 0.5);
                
                // Visual feedback
                const pad = document.querySelector(`[data-sound="${sound}"]`);
                pad.classList.add('active');
                setTimeout(() => pad.classList.remove('active'), 100);
            }
            
            // Function to play guitar notes
            function playGuitarNote(note) {
                // Find the frequency for the note
                const frequencies = {
                    'E': 82.41,
                    'A': 110.00,
                    'D': 146.83,
                    'G': 196.00,
                    'B': 246.94,
                    'E2': 329.63,
                    'X':500.03,
                    'P':800.67,
                    'Q':1000.43,
                    'W':1142.80
                };
                
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                
                osc.type = 'sawtooth';
                osc.frequency.value = frequencies[note];
                
                gain.gain.setValueAtTime(0.3, audioContext.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1.5);
                
                // Add a filter for guitar-like sound
                const filter = audioContext.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.value = 1000;
                
                osc.connect(filter);
                filter.connect(gain);
                gain.connect(audioContext.destination);
                
                osc.start();
                osc.stop(audioContext.currentTime + 1.5);
                
                // Visual feedback
                const string = document.querySelector(`[data-note="${note}"]`);
                string.classList.add('active');
                setTimeout(() => string.classList.remove('active'), 500);
            }
        });