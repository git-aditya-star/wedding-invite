import { weddingConfig, type MusicTrackOption } from '../config/wedding';

type TrackId = MusicTrackOption['id'];

class WeddingAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private activeTrackId: TrackId = weddingConfig.music.defaultTrackId;
  private isPlaying = false;

  private getTrackUrl(trackId: TrackId): string {
    const found = weddingConfig.music.tracks.find((t) => t.id === trackId);
    return found ? found.src : weddingConfig.music.tracks[0].src;
  }

  private clearFade(): void {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeIn(targetVolume = 0.55): void {
    this.clearFade();
    if (!this.audio) return;
    this.audio.volume = 0.02;
    this.fadeTimer = window.setInterval(() => {
      if (!this.audio) {
        this.clearFade();
        return;
      }
      const next = Math.min(targetVolume, this.audio.volume + 0.04);
      this.audio.volume = next;
      if (next >= targetVolume) {
        this.clearFade();
      }
    }, 60);
  }

  public start(trackId: TrackId): void {
    const src = this.getTrackUrl(trackId);
    const trackChanged = this.activeTrackId !== trackId || !this.audio;
    this.activeTrackId = trackId;

    if (trackChanged) {
      this.clearFade();
      if (this.audio) {
        this.audio.pause();
        this.audio.src = '';
      }
      this.audio = new Audio(src);
      this.audio.loop = true;
      this.audio.preload = 'auto';
    }

    if (!this.audio) return;

    this.isPlaying = true;
    void this.audio
      .play()
      .then(() => {
        this.fadeIn(0.55);
      })
      .catch(() => {
        this.isPlaying = false;
      });
  }

  public pause(): void {
    this.isPlaying = false;
    this.clearFade();
    if (this.audio) {
      this.audio.pause();
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public dispose(): void {
    this.pause();
    if (this.audio) {
      this.audio.src = '';
      this.audio = null;
    }
  }
}

export const audioEngine = new WeddingAudioEngine();
