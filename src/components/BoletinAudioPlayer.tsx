"use client";

import { useEffect, useId, useRef, useState } from "react";

interface BoletinAudioPlayerProps {
  url: string;
  title?: string;
}

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const rem = Math.floor(sec % 60);
  return `${mins}:${rem.toString().padStart(2, "0")}`;
}

export function BoletinAudioPlayer({ url, title }: BoletinAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  /* cada control deslizante lleva su nombre a la vista: el título del audio nombra la barra de avance */
  const seekId = useId();
  const volumeId = useId();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (value: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrentTime(value);
  };

  const handleVolumeChange = (value: number) => {
    setVolume(value);
    if (value === 0) {
      setMuted(true);
    } else if (muted) {
      setMuted(false);
    }
  };

  const toggleMute = () => {
    setMuted((prev) => !prev);
  };

  const silent = muted || volume === 0;

  return (
    <div className="player">
      <audio
        ref={audioRef}
        src={url}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      <button
        type="button"
        className="player__play"
        onClick={togglePlay}
        disabled={hasError}
        aria-label={isPlaying ? "Pausar audio" : "Reproducir audio"}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      <div className="player__main">
        <div className="player__top">
          <label className="player__title" htmlFor={seekId}>
            {title ?? "Audio de la nota"}
          </label>
          <span className="player__time">
            {formatSeconds(currentTime)} / {formatSeconds(duration)}
          </span>
        </div>
        {hasError ? (
          <p className="player__error">No se pudo cargar el audio en este momento.</p>
        ) : (
          <input
            id={seekId}
            type="range"
            className="player__seek"
            min={0}
            max={duration || 0}
            step={0.1}
            value={currentTime}
            onChange={(e) => handleSeek(Number(e.target.value))}
          />
        )}
      </div>

      <div className="player__vol">
        <button
          type="button"
          className="player__mute"
          onClick={toggleMute}
          aria-label={silent ? "Activar sonido" : "Silenciar"}
        >
          {silent ? <MuteIcon /> : <VolumeIcon />}
        </button>
        <div className="player__field">
          <label htmlFor={volumeId}>Volumen</label>
          <input
            id={volumeId}
            type="range"
            className="player__volume"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => handleVolumeChange(Number(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
}

const PlayIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path
      d="M6.5 4.2v11.6a.6.6 0 0 0 .9.5l9-5.8a.6.6 0 0 0 0-1L7.4 3.7a.6.6 0 0 0-.9.5Z"
      fill="currentColor"
    />
  </svg>
);
const PauseIcon = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <rect x="5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
    <rect x="11.5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
  </svg>
);
const VolumeIcon = () => (
  <svg
    viewBox="0 0 20 20"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 8v4h3l4 3.5v-11L6 8H3Z" />
    <path d="M13.5 7.5a3.5 3.5 0 0 1 0 5M15.8 5.2a6.8 6.8 0 0 1 0 9.6" />
  </svg>
);
const MuteIcon = () => (
  <svg
    viewBox="0 0 20 20"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 8v4h3l4 3.5v-11L6 8H3Z" />
    <path d="m13.5 8 4 4m0-4-4 4" />
  </svg>
);
