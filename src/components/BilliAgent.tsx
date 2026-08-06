"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const CAPTURE_INTERVAL_MS = 20000;
const CAPTURE_WIDTH = 1024;

type Status = "idle" | "starting" | "watching" | "error";

export default function BilliAgent() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [thinking, setThinking] = useState(false);
  const [localMode, setLocalMode] = useState(false);
  const [keyConfigured, setKeyConfigured] = useState(true);

  const streamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathRef = useRef(pathname);
  const busyRef = useRef(false);
  const requestSuggestionsRef = useRef<(() => Promise<void>) | null>(null);

  useEffect(() => {
    pathRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    void requestSuggestionsRef.current?.();
  }, [open, pathname]);

  const stopWatching = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setStatus("idle");
    setThinking(false);
  }, []);

  const captureFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth) return null;

    const scale = Math.min(1, CAPTURE_WIDTH / video.videoWidth);
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.6);
  }, []);

  const requestSuggestions = useCallback(async () => {
    if (busyRef.current) return;
    const image = captureFrame();

    busyRef.current = true;
    setThinking(true);
    try {
      const response = await fetch("/api/billi/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image, pagePath: pathRef.current }),
      });
      const data = (await response.json()) as {
        suggestions?: string[];
        mode?: string;
        keyConfigured?: boolean;
        notice?: string;
        error?: string;
      };
      if (!response.ok) {
        setMessage(data.error ?? "Billi could not reach its brain.");
        return;
      }
      setMessage(data.notice ?? null);
      setLocalMode(data.mode === "local");
      setKeyConfigured(data.keyConfigured !== false);
      setSuggestions(data.suggestions ?? []);
    } catch {
      setMessage("Network error while asking Billi.");
    } finally {
      busyRef.current = false;
      setThinking(false);
    }
  }, [captureFrame]);

  useEffect(() => {
    requestSuggestionsRef.current = requestSuggestions;
  }, [requestSuggestions]);

  const startWatching = useCallback(async () => {
    if (!navigator.mediaDevices?.getDisplayMedia) {
      setStatus("error");
      setMessage("This browser does not support screen capture.");
      return;
    }
    setStatus("starting");
    setMessage(null);
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: { frameRate: 1 },
        audio: false,
      });
      streamRef.current = stream;
      stream.getVideoTracks()[0]?.addEventListener("ended", stopWatching);
      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        await video.play();
      }
      setStatus("watching");
      void requestSuggestions();
    } catch {
      setStatus("idle");
      setMessage("Screen sharing was cancelled.");
    }
  }, [requestSuggestions, stopWatching]);

  useEffect(() => {
    if (status !== "watching") return;
    const timer = window.setInterval(() => {
      void requestSuggestions();
    }, CAPTURE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [status, requestSuggestions]);

  useEffect(() => stopWatching, [stopWatching]);

  const watching = status === "watching";

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <video ref={videoRef} className="hidden" muted playsInline />
      <canvas ref={canvasRef} className="hidden" />

      {open && (
        <div className="w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-slate-900">Billi</p>
              <p className="text-xs text-slate-500">
                {watching
                  ? thinking
                    ? "Looking at your screen…"
                    : "Watching your screen"
                  : "Screen watching is off"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded px-2 py-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close Billi"
            >
              ✕
            </button>
          </div>

          {message && (
            <p className="mt-3 rounded-lg bg-amber-50 p-2 text-xs text-amber-800">
              {message}
            </p>
          )}

          <ul className="mt-3 space-y-2">
            {suggestions.length === 0 && !message && (
              <li className="text-sm text-slate-500">
                Ask Billi for a tip, or share your screen for live suggestions.
              </li>
            )}
            {suggestions.map((suggestion) => (
              <li
                key={suggestion}
                className="rounded-lg bg-slate-100 p-2 text-sm text-slate-800"
              >
                {suggestion}
              </li>
            ))}
          </ul>

          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={() => void requestSuggestions()}
              disabled={thinking}
              className="flex-1 rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white disabled:opacity-50"
            >
              Ask now
            </button>
            {watching ? (
              <button
                type="button"
                onClick={stopWatching}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Stop
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void startWatching()}
                disabled={status === "starting"}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {status === "starting" ? "Waiting…" : "Share screen"}
              </button>
            )}
          </div>

          <p className="mt-3 text-[11px] leading-snug text-slate-400">
            {!keyConfigured
              ? "No vision API key configured — showing local page tips."
              : localMode
                ? "Showing local page tips. Share your screen for AI suggestions."
                : "Screenshots are sent to the vision API only while sharing is on, and are never stored."}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-2xl shadow-lg transition hover:scale-105"
        aria-label="Open Billi assistant"
      >
        🐱
        {watching && (
          <span className="absolute right-1 top-1 h-3 w-3 rounded-full bg-emerald-400" />
        )}
      </button>
    </div>
  );
}
