"use client";

import { useEffect, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";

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

  return (
    <div className="mt-6 rounded-2xl border border-slate-200 bg-[#0B1B3B] p-4 text-white shadow-xs sm:p-5">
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

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          disabled={hasError}
          aria-label={isPlaying ? "Pausar audio" : "Reproducir audio"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F5A623] text-[#0B1B3B] shadow-xs transition hover:bg-[#e59716] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            {title ? (
              <p className="inline-flex min-w-0 items-center gap-1.5 truncate text-sm font-bold text-white">
                <Music className="h-3.5 w-3.5 shrink-0 text-[#F5A623]" />
                <span className="truncate">{title}</span>
              </p>
            ) : (
              <span />
            )}
            <span className="shrink-0 font-mono text-xs text-slate-300">
              {formatSeconds(currentTime)} / {formatSeconds(duration)}
            </span>
          </div>

          {hasError ? (
            <p className="mt-1.5 text-xs text-amber-300">
              No se pudo cargar el audio en este momento.
            </p>
          ) : (
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={currentTime}
              onChange={(e) => handleSeek(Number(e.target.value))}
              aria-label="Progreso del audio"
              className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/20 accent-[#F5A623]"
            />
          )}
        </div>

        {/* Control de volumen */}
        <div className="hidden items-center gap-2 border-l border-white/15 pl-3 sm:flex">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted || volume === 0 ? "Activar sonido" : "Silenciar"}
            className="text-slate-300 transition hover:text-[#F5A623]"
          >
            {muted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={muted ? 0 : volume}
            onChange={(e) => handleVolumeChange(Number(e.target.value))}
            aria-label="Volumen"
            className="h-1.5 w-20 cursor-pointer appearance-none rounded-full bg-white/20 accent-[#F5A623]"
          />
        </div>
      </div>

      {/* Control de volumen compacto en móvil */}
      <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3 sm:hidden">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted || volume === 0 ? "Activar sonido" : "Silenciar"}
          className="text-slate-300 transition hover:text-[#F5A623]"
        >
          {muted || volume === 0 ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={muted ? 0 : volume}
          onChange={(e) => handleVolumeChange(Number(e.target.value))}
          aria-label="Volumen"
          className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/20 accent-[#F5A623]"
        />
      </div>
    </div>
  );
}
