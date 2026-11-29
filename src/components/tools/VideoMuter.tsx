"use client";

import { useEffect, useRef, useState } from "react";
import { DownloadIcon } from "@/components/Icons";
import { track } from "@/lib/analytics";
import { downloadBlob, extOf, formatBytes, MB, sanitizeBaseName } from "@/lib/files";
import { cancelFFmpeg, getFFmpeg, mediaKind, muteVideoArgs } from "@/lib/media";
import { Dropzone, ErrorMessage, Notice, Progress, Stat } from "./ui";

const MAX_SIZE = 500 * MB;
const ACCEPT_VIDEO = "video/*,.mp4,.mov,.avi,.webm,.mkv,.m4v,.3gp,.wmv,.flv";

export default function VideoMuter() {
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [stage, setStage] = useState<"idle" | "loading" | "working">("idle");
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ blob: Blob; name: string } | null>(null);
  const cancelled = useRef(false);

  useEffect(() => track("tool_open", { tool: "remove-audio-from-video" }), []);
  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url]);

  const busy = stage !== "idle";

  function reset() {
    if (url) URL.revokeObjectURL(url);
    setFile(null);
    setUrl("");
    setResult(null);
    setError("");
  }

  function pick(files: File[]) {
    const f = files[0];
    setError("");
    setResult(null);
    if (f.size > MAX_SIZE) return setError("File size exceeds the allowed limit of 500 MB.");
    if (mediaKind(f) !== "video") return setError("Please upload a video file.");
    if (url) URL.revokeObjectURL(url);
    setFile(f);
    setUrl(URL.createObjectURL(f));
    track("file_upload", { tool: "remove-audio-from-video", ext: extOf(f.name) });
  }

  async function run() {
    if (!file) return;
    setError("");
    setResult(null);
    cancelled.current = false;
    setStage("loading");
    setProgress(null);

    let ffmpeg;
    try {
      ffmpeg = await getFFmpeg();
    } catch {
      setStage("idle");
      setError("The tool could not be loaded. Please check your internet connection and try again.");
      track("tool_error", { tool: "remove-audio-from-video", stage: "load" });
      return;
    }

    setStage("working");
    const ext = extOf(file.name) || "mp4";
    const input = `input.${ext}`;
    const output = `output.${ext}`;
    const onProgress = ({ progress: p }: { progress: number }) => setProgress(Math.min(1, Math.max(0, p)));
    ffmpeg.on("progress", onProgress);
    try {
      await ffmpeg.writeFile(input, new Uint8Array(await file.arrayBuffer()));
      const code = await ffmpeg.exec(muteVideoArgs(input, output));
      if (cancelled.current) return;
      if (code !== 0) throw new Error(`ffmpeg exit ${code}`);
      const data = (await ffmpeg.readFile(output)) as Uint8Array;
      if (!data.length) throw new Error("empty output");
      setResult({
        blob: new Blob([data as BlobPart], { type: file.type || "video/mp4" }),
        name: `${sanitizeBaseName(file.name)}-muted.${ext}`,
      });
      track("conversion_complete", { tool: "remove-audio-from-video" });
    } catch {
      if (!cancelled.current) {
        setError("Removing the audio failed. The file may use an unsupported codec. Please try another video.");
        track("tool_error", { tool: "remove-audio-from-video" });
      }
    } finally {
      ffmpeg.off("progress", onProgress);
      await ffmpeg.deleteFile(input).catch(() => {});
      await ffmpeg.deleteFile(output).catch(() => {});
      setStage("idle");
      setProgress(null);
    }
  }

  if (!file) {
    return (
      <div className="space-y-4">
        <Dropzone
          accept={ACCEPT_VIDEO}
          onFiles={pick}
          title="Drag & drop your video here"
          buttonLabel="Choose Video"
          hint="MP4, MOV, AVI, WebM, MKV · up to 500 MB · muted in your browser"
        />
        <ErrorMessage>{error}</ErrorMessage>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line px-4 py-3">
        <div className="min-w-0">
          <p className="truncate font-medium text-ink">{file.name}</p>
          <p className="text-sm text-muted">{formatBytes(file.size)}</p>
        </div>
        <button type="button" className="btn btn-ghost" disabled={busy} onClick={reset}>
          Choose another file
        </button>
      </div>

      <video src={url} controls preload="metadata" className="w-full rounded-2xl bg-black" />

      <Notice>
        The picture is copied straight through rather than re-encoded, so it keeps its original quality and the
        file is never uploaded.
      </Notice>

      {busy ? (
        <div className="space-y-3">
          <Progress
            value={progress}
            label={stage === "loading" ? "Loading the tool (about 30 MB, only the first time)…" : "Removing audio…"}
          />
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              cancelled.current = true;
              cancelFFmpeg();
            }}
          >
            Cancel
          </button>
        </div>
      ) : (
        <button type="button" className="btn btn-primary w-full sm:w-auto" onClick={run}>
          Remove Audio
        </button>
      )}

      <ErrorMessage>{error}</ErrorMessage>

      {result && (
        <div className="space-y-4 rounded-2xl border border-line p-4">
          <dl className="grid grid-cols-2 gap-3">
            <Stat label="Original" value={formatBytes(file.size)} />
            <Stat label="Without audio" value={formatBytes(result.blob.size)} tone="good" />
          </dl>
          <button
            type="button"
            className="btn btn-primary w-full sm:w-auto"
            onClick={() => downloadBlob(result.blob, result.name)}
          >
            <DownloadIcon width={18} height={18} />
            Download {result.name.split(".").pop()?.toUpperCase()}
          </button>
        </div>
      )}
    </div>
  );
}
