import "./style.css";

class LeagueTimer {
  private isRunning = false;
  private intervalId: number | null = null;
  private timeElapsed = 0;
  private audioContext: AudioContext | null = null;
  private sounds: AudioBuffer[] = [];

  private startButton!: HTMLButtonElement;
  private stopButton!: HTMLButtonElement;
  private resetButton!: HTMLButtonElement;
  private timerDisplay!: HTMLElement;
  private statusDisplay!: HTMLElement;

  constructor() {
    this.initializeAudio();
    this.createUI();
    this.bindEvents();
  }

  private async initializeAudio() {
    try {
      this.audioContext = new AudioContext();
      await this.loadSounds();
    } catch (error) {
      console.error("Failed to initialize audio:", error);
    }
  }

  private async loadSounds() {
    if (!this.audioContext) return;

    // Create different frequency tones for variety
    const frequencies = [440, 523, 659, 784, 880]; // A4, C5, E5, G5, A5

    for (const freq of frequencies) {
      const buffer = this.audioContext.createBuffer(
        1,
        this.audioContext.sampleRate * 0.3,
        this.audioContext.sampleRate
      );
      const channelData = buffer.getChannelData(0);

      for (let i = 0; i < channelData.length; i++) {
        const t = i / this.audioContext.sampleRate;
        channelData[i] =
          Math.sin(2 * Math.PI * freq * t) * Math.exp(-t * 3) * 0.3;
      }

      this.sounds.push(buffer);
    }
  }

  private playSound() {
    if (!this.audioContext || this.sounds.length === 0) return;

    try {
      const randomSound =
        this.sounds[Math.floor(Math.random() * this.sounds.length)];
      const source = this.audioContext.createBufferSource();
      source.buffer = randomSound;
      source.connect(this.audioContext.destination);
      source.start();
    } catch (error) {
      console.error("Failed to play sound:", error);
    }
  }

  private createUI() {
    const app = document.querySelector<HTMLDivElement>("#app")!;

    app.innerHTML = `
      <div class="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
        <div class="bg-black/30 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/10 max-w-md w-full">
          <div class="text-center mb-8">
            <h1 class="text-4xl font-bold text-white mb-2">League Timer</h1>
            <p class="text-blue-200">Minimap Check Reminder</p>
          </div>

          <div class="text-center mb-8">
            <div id="timer-display" class="text-6xl font-mono font-bold text-white mb-4">00:00</div>
            <div id="status-display" class="text-lg text-blue-200">Ready to start</div>
          </div>

          <div class="flex gap-4 justify-center">
            <button id="start-btn" class="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
              Start
            </button>
            <button id="stop-btn" class="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
              Stop
            </button>
            <button id="reset-btn" class="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200">
              Reset
            </button>
          </div>

          <div class="mt-8 p-4 bg-blue-900/30 rounded-lg border border-blue-500/30">
            <p class="text-sm text-blue-200 text-center">
              🗺️ Check your minimap every 5 seconds!<br>
              A sound will play to remind you.
            </p>
          </div>
        </div>
      </div>
    `;

    this.startButton = document.getElementById(
      "start-btn"
    ) as HTMLButtonElement;
    this.stopButton = document.getElementById("stop-btn") as HTMLButtonElement;
    this.resetButton = document.getElementById(
      "reset-btn"
    ) as HTMLButtonElement;
    this.timerDisplay = document.getElementById("timer-display") as HTMLElement;
    this.statusDisplay = document.getElementById(
      "status-display"
    ) as HTMLElement;
  }

  private bindEvents() {
    this.startButton.addEventListener("click", () => this.start());
    this.stopButton.addEventListener("click", () => this.stop());
    this.resetButton.addEventListener("click", () => this.reset());
  }

  private start() {
    if (this.isRunning) return;

    // Resume audio context if needed
    if (this.audioContext?.state === "suspended") {
      this.audioContext.resume();
    }

    this.isRunning = true;
    this.startButton.disabled = true;
    this.stopButton.disabled = false;
    this.statusDisplay.textContent = "Timer running - Check your minimap!";

    this.intervalId = window.setInterval(() => {
      this.timeElapsed++;
      this.updateDisplay();

      // Play sound every 5 seconds
      if (this.timeElapsed % 5 === 0) {
        this.playSound();
        this.flashReminder();
      }
    }, 1000);
  }

  private stop() {
    if (!this.isRunning) return;

    this.isRunning = false;
    this.startButton.disabled = false;
    this.stopButton.disabled = true;
    this.statusDisplay.textContent = "Timer stopped";

    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private reset() {
    this.stop();
    this.timeElapsed = 0;
    this.updateDisplay();
    this.statusDisplay.textContent = "Ready to start";
  }

  private updateDisplay() {
    const minutes = Math.floor(this.timeElapsed / 60);
    const seconds = this.timeElapsed % 60;
    this.timerDisplay.textContent = `${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }

  private flashReminder() {
    this.statusDisplay.textContent = "🗺️ CHECK MINIMAP NOW! 🗺️";
    this.statusDisplay.classList.add("text-yellow-400", "animate-pulse");

    setTimeout(() => {
      this.statusDisplay.textContent = "Timer running - Check your minimap!";
      this.statusDisplay.classList.remove("text-yellow-400", "animate-pulse");
    }, 2000);
  }
}

// Initialize the timer when the page loads
new LeagueTimer();
