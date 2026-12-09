import type { Tool } from "@/lib/types";

/** Audio/video landing pages for queries big converter sites rank for, backed by the existing FFmpeg converter. */
export const gapMediaTools: Tool[] = [
  {
    slug: "webm-to-mp4",
    category: "media",
    name: "WebM to MP4",
    h1: "WebM to MP4 Converter",
    title: "Converting WebM to MP4 Free – No Watermark",
    updated: "2026-12-09",
    metaDescription:
      "Convert WebM to MP4 online free with no watermark. Make screen recordings and browser videos play on iPhone, Windows and WhatsApp. No signup, no upload.",
    short: "Make WebM videos play everywhere as MP4.",
    intro:
      "Short answer: add your .webm file, keep MP4 selected, pick High/Balanced/Small file, press Convert, and the video downloads re-encoded as H.264 + AAC MP4 — the format iPhone, WhatsApp and nearly every editor expects. No watermark, no signup.",
    widget: { type: "media", from: "webm", to: "mp4" },
    howTo: ["Add your .webm video.", "MP4 is preselected. Choose High, Balanced or Small file.", "Press “Convert” and download the MP4."],
    sections: [
      {
        heading: "Why convert WebM to MP4",
        paragraphs: [
          "WebM (VP8/VP9) is great for the web but poorly supported by iPhones, older Windows players, PowerPoint and many editing apps. MP4 with H.264 video is the most compatible format there is.",
        ],
      },
      {
        heading: "Quality and file size",
        list: [
          "High: visually the same as the original, larger file.",
          "Balanced: recommended for sharing and uploading.",
          "Small file: smallest size for messaging apps.",
        ],
      },
      {
        heading: "Re-encoded with FFmpeg, inside your browser tab",
        paragraphs: [
          "The VP8/VP9-to-H.264 re-encoding runs through FFmpeg compiled to WebAssembly, directly in this browser tab rather than on a remote server. The engine (~30 MB) downloads once from a CDN and is cached after that; your WebM file is never uploaded.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a watermark or time limit?", a: "No watermark and no time limit. Files up to 500 MB are supported." },
      { q: "Can I convert WebM to MP4 on iPhone?", a: "Yes, in Safari on iOS. Long videos are faster to convert on a computer." },
      { q: "Can I extract only the audio?", a: "Yes. Choose MP3 as the output format to get the sound only." },
    ],
    related: ["mkv-to-mp4", "avi-to-mp4", "mov-to-mp4", "mp4-to-gif", "media-converter"],
    keywords: ["webm to mp4", "converting webm to mp4", "webm to mp4 conversion", "webm to mp4 no watermark", "convert webm to mp4 free"],
  },
  {
    slug: "mkv-to-mp4",
    category: "media",
    name: "MKV to MP4",
    h1: "MKV to MP4 Converter",
    title: "MKV to MP4 Converter Free – Ripped Movies & TV",
    updated: "2026-12-09",
    metaDescription:
      "Convert MKV to MP4 online free. Make MKV videos play on TVs, phones and editors as standard MP4. Files up to 500 MB, no signup, no upload, no watermark.",
    short: "Convert MKV videos to compatible MP4.",
    intro:
      "Short answer: add your .mkv file, keep MP4 selected, pick a quality, press Convert, and an MP4 downloads with the main video and audio track — no software download, no watermark, and nothing is uploaded.",
    widget: { type: "media", from: "mkv", to: "mp4" },
    howTo: ["Add your .mkv file.", "MP4 is preselected. Pick a quality.", "Press “Convert” and download the MP4."],
    sections: [
      {
        heading: "MKV vs MP4",
        paragraphs: [
          "Both are containers. MKV can hold many audio and subtitle tracks, while MP4 is supported by practically every device and platform. Converting re-encodes the main video and audio track into the most compatible MP4 format.",
        ],
      },
      {
        heading: "Why MKV shows up so often in ripped movies and TV",
        paragraphs: [
          "Rip and encode tools default to MKV because it can hold several audio languages, subtitle tracks and a high-bitrate video stream side by side in one archive-quality file — exactly the flexibility an archive wants and a TV or phone doesn't need. Converting here keeps only the main video and audio track, which is all most playback devices will use anyway.",
        ],
      },
    ],
    faqs: [
      { q: "Is MKV to MP4 free here?", a: "Yes, completely free with no watermark and no signup." },
      { q: "How long does it take?", a: "Roughly as long as the video plays, often longer on phones. Choose “Small file” for faster results." },
      { q: "Does the MP4 keep the same audio language as the MKV?", a: "The default or first audio track is kept. If your MKV has multiple language tracks, only the one selected by the source gets carried into the MP4 – alternate language tracks are not preserved." },
    ],
    related: ["webm-to-mp4", "avi-to-mp4", "mov-to-mp4", "video-to-mp3", "media-converter"],
    keywords: ["mkv to mp4", "mkv to mp4 converter free", "mkv to mp4 converter online", "convert ripped movie mkv to mp4", "mkv to mp4 no upload"],
  },
  {
    slug: "avi-to-mp4",
    category: "media",
    name: "AVI to MP4",
    h1: "AVI to MP4 Converter",
    title: "AVI to MP4 Format Converter – Free, No Upload",
    updated: "2026-12-09",
    metaDescription:
      "Convert AVI to MP4 online free. Turn old AVI videos from cameras and PCs into modern MP4 that plays on phones, TVs and YouTube. No signup, no upload.",
    short: "Turn old AVI videos into modern MP4.",
    intro:
      "Short answer: add your .avi file, keep MP4 selected, choose a quality, press Convert, and a modern MP4 downloads that plays on phones, TVs and YouTube — usually smaller than the original AVI too. AVI is an old Windows format that many platforms handle poorly today.",
    widget: { type: "media", from: "avi", to: "mp4" },
    howTo: ["Add your .avi video.", "MP4 is preselected. Choose a quality.", "Press “Convert” and download."],
    sections: [
      {
        heading: "Smaller files with MP4",
        paragraphs: [
          "Old AVI files often use outdated codecs and are large. Converting to MP4 with H.264 usually makes them noticeably smaller at the same visual quality, which helps when uploading or sharing.",
        ],
      },
      {
        heading: "No codec pack to install — the decoding happens in-browser",
        paragraphs: [
          "Old AVI files sometimes need a codec pack installed before Windows Media Player or another app will even open them. This page sidesteps that: FFmpeg compiled to WebAssembly decodes the AVI and writes the MP4 inside your browser tab, so nothing needs installing and the file is never uploaded.",
        ],
      },
    ],
    faqs: [
      { q: "Will my AVI lose quality?", a: "Choose “High” to keep the video visually the same as the original." },
      { q: "Can I upload the MP4 to YouTube?", a: "Yes. MP4 with H.264 and AAC is YouTube’s recommended format." },
    ],
    related: ["mkv-to-mp4", "webm-to-mp4", "mov-to-mp4", "media-converter"],
    keywords: ["avi to mp4", "avi to mp4 format", "converter for avi to mp4", "avi to mp4 converter free", "convert old avi to mp4"],
  },
  {
    slug: "mp3-to-wav",
    category: "media",
    name: "MP3 to WAV",
    h1: "MP3 to WAV Converter",
    title: "MP3 to WAV Conversion – Free, Uncompressed 16-bit",
    updated: "2026-12-09",
    metaDescription:
      "Do an MP3 to WAV conversion free: uncompressed 16-bit PCM for Audacity, DJ software or any device that only takes WAV. Runs in your browser, no upload.",
    short: "Convert MP3 to uncompressed WAV.",
    intro:
      "Short answer: add the MP3 below, WAV is already selected as the output, and pressing Convert gives you 16-bit PCM WAV at the source file's original sample rate — ready to drop into Audacity, a DJ deck, or any hardware that won't take MP3. Nothing uploads to a server.",
    widget: { type: "media", from: "mp3", to: "wav" },
    howTo: ["Add your .mp3 file.", "WAV is preselected.", "Press “Convert” and download the WAV."],
    sections: [
      {
        heading: "Does converting MP3 to WAV bring back lost quality?",
        paragraphs: [
          "No — once MP3 compression has discarded audio detail, no later conversion restores it. What WAV adds is compatibility and safe editing headroom: a WAV file can be cut, mixed and re-saved repeatedly without stacking additional lossy compression on top, which is exactly what happens if you keep re-exporting as MP3.",
        ],
      },
      {
        heading: "MP3 to WAV runs locally, not on a server",
        paragraphs: [
          "This page decodes the MP3 and writes the WAV using FFmpeg compiled to WebAssembly, so the whole conversion happens inside your browser tab rather than on a remote server. The engine itself (about 30 MB) downloads once on first use; after that, files up to 500 MB convert without ever leaving your device.",
        ],
      },
      {
        heading: "Which devices and programs actually require WAV",
        paragraphs: [
          "Most people doing an MP3 to WAV conversion aren't chasing better sound — they've hit software or hardware that flatly refuses MP3. Older PBX and IVR phone systems, some car head units and karaoke machines, hardware samplers, and most digital audio workstations expect uncompressed input before they'll load a track at all.",
        ],
      },
    ],
    faqs: [
      { q: "How do I do an MP3 to WAV conversion for free?", a: "Add the MP3 file here — WAV is already the selected output — press Convert, and download. Everything happens in your browser; nothing is uploaded." },
      { q: "Why is the resulting WAV file so much bigger than the MP3?", a: "WAV stores audio uncompressed, roughly 10 MB per minute of stereo sound. That size increase is expected and not a sign of anything wrong." },
      { q: "What exact WAV format does this produce?", a: "16-bit PCM at the original file's sample rate — the most widely compatible WAV variant, accepted by virtually every editor and device." },
      { q: "Does converting from MP3 to WAV improve the audio quality?", a: "No. It removes further lossy re-compression going forward, but detail already discarded by the original MP3 encoding cannot be recovered." },
    ],
    related: ["wav-to-mp3", "wav-to-flac", "flac-to-mp3", "media-converter"],
    keywords: ["mp3 to wav", "mp3 to wav conversion", "convert from mp3 to wav", "mp3 to wav converter", "convert mp3 to wav"],
  },
  {
    slug: "flac-to-mp3",
    category: "media",
    name: "FLAC to MP3",
    h1: "FLAC to MP3 Converter",
    title: "FLAC to MP3 Converter Free – Up to 320 kbps",
    updated: "2026-12-09",
    metaDescription:
      "Convert FLAC to MP3 online free at up to 320 kbps. Shrink lossless music files for phones, cars and players that don’t support FLAC. No signup, no upload.",
    short: "Shrink lossless FLAC music to MP3.",
    intro:
      "Short answer: add your .flac file, keep MP3 selected at 320 kbps, press Convert, and an MP3 downloads at roughly a quarter of the FLAC's size with sound most listeners can't tell apart from the original. Use this when a phone, car stereo or player simply won't play FLAC.",
    widget: { type: "media", from: "flac", to: "mp3" },
    howTo: ["Add your .flac file.", "MP3 is preselected – choose 320 kbps for the best quality.", "Press “Convert” and download."],
    sections: [
      {
        heading: "How much smaller is MP3?",
        paragraphs: [
          "A typical FLAC album track is 25–40 MB; the same track as a 320 kbps MP3 is about 8–10 MB, and at 192 kbps about 5–6 MB. Most listeners can’t tell 320 kbps MP3 from FLAC on everyday headphones.",
        ],
      },
      {
        heading: "Encoded with FFmpeg on your own device",
        paragraphs: [
          "This page decodes the FLAC and encodes the MP3 using FFmpeg compiled to WebAssembly, so the conversion happens in your browser tab. The engine (~30 MB) downloads once from a CDN and is cached afterward; your music file is never uploaded.",
        ],
      },
    ],
    faqs: [
      { q: "Which bitrate should I choose for FLAC to MP3?", a: "320 kbps for music you care about, 192 kbps for everyday listening." },
      { q: "Are tags like title and artist kept?", a: "Basic metadata is usually carried over by FFmpeg, but cover art may not be." },
    ],
    related: ["wav-to-mp3", "aac-to-mp3", "m4a-to-mp3", "media-converter"],
    keywords: ["flac to mp3", "flac to mp3 converter", "flac to mp3 320kbps", "flac to mp3 free", "convert flac to mp3 online"],
  },
  {
    slug: "video-to-mp3",
    category: "media",
    name: "Video to MP3",
    h1: "Video to MP3 Converter",
    title: "Change Video to MP3 Free – Any Format, Up to 320kbps",
    updated: "2026-12-09",
    metaDescription:
      "Convert video to MP3 online free. Extract the audio from MP4, MOV, MKV, AVI or WebM videos at up to 320 kbps. No signup, no upload, works on mobile.",
    short: "Extract audio from any video as MP3.",
    intro:
      "Short answer: add any video file — MP4, MOV, MKV, AVI or WebM — keep MP3 selected, choose a bitrate, press Convert, and only the audio downloads as an MP3. Good for lectures, interviews, meetings or any recording where you only need the sound, not the picture.",
    widget: { type: "media", to: "mp3" },
    howTo: ["Add your video file.", "MP3 is preselected – choose 128, 192 or 320 kbps.", "Press “Convert” and download the MP3."],
    sections: [
      {
        heading: "Works with every common video format",
        paragraphs: [
          "MP4, MOV (iPhone), MKV, AVI, WebM, 3GP and more are supported. Only the audio track is processed, so extracting audio is much faster than converting video.",
        ],
      },
      {
        heading: "Use your own files",
        paragraphs: [
          "The converter works with files on your device; it does not download videos from websites. Only convert content you own or have permission to use.",
        ],
      },
      {
        heading: "Audio extraction runs through FFmpeg, locally",
        paragraphs: [
          "Whatever the source format, this page uses FFmpeg compiled to WebAssembly to pull out and re-encode just the audio track, inside your browser tab. The ~30 MB engine loads once and is cached; the video file never leaves your device.",
        ],
      },
    ],
    faqs: [
      { q: "Can I convert a video to MP3 on my phone?", a: "Yes. Pick the video from your gallery in Chrome or Safari and download the MP3." },
      { q: "Which bitrate is best?", a: "128 kbps for speech, 192 kbps for most music, 320 kbps for the highest MP3 quality." },
      { q: "Can I paste a link instead?", a: "No. Only files from your device are supported." },
    ],
    related: ["mp4-to-mp3", "remove-audio-from-video", "m4a-to-mp3", "media-converter"],
    keywords: ["video to mp3", "change video to mp3", "video to mp3 converter", "video to mp3 free", "extract audio from video"],
  },
  {
    slug: "aac-to-mp3",
    category: "media",
    name: "AAC to MP3",
    h1: "AAC to MP3 Converter",
    title: "AAC to MP3 Converter – Free Online, Up to 320 kbps",
    updated: "2026-12-09",
    metaDescription:
      "Convert AAC to MP3 online free at 128, 192 or 320 kbps. Make AAC recordings and songs play in any car stereo, player or app. No signup, no upload, no app.",
    short: "Convert AAC audio to universal MP3.",
    intro:
      "AAC audio from phones, recorders and video downloads doesn’t play on every car stereo, MP3 player or editing app. Convert AAC to MP3 in your browser on Windows, Mac, Android or iPhone – no software, no account.",
    widget: { type: "media", from: "aac", to: "mp3" },
    howTo: ["Add your .aac file.", "MP3 is preselected. Choose 128, 192 or 320 kbps.", "Press “Convert” and download the MP3."],
    sections: [
      {
        heading: "AAC vs MP3: bitrate and quality",
        paragraphs: [
          "AAC is more efficient than MP3, so a 128 kbps AAC sounds roughly like a 160–192 kbps MP3. When converting, pick an MP3 bitrate at least as high as the AAC source – 192 kbps for most music, 320 kbps if you want to lose as little as possible, 128 kbps for speech.",
        ],
      },
      {
        heading: "Convert AAC to MP3 without iTunes or Audacity",
        paragraphs: [
          "Instead of installing iTunes, Apple Music settings or Audacity with extra plugins, open this page, add the file and convert. Files with the .m4a extension are usually AAC too – use the M4A to MP3 converter for those.",
        ],
      },
      {
        heading: "Decoded and re-encoded with FFmpeg, not a remote server",
        paragraphs: [
          "The AAC-to-MP3 conversion uses FFmpeg compiled to WebAssembly, running inside this browser tab rather than an upload-based converter. The engine (~30 MB) downloads once and is cached; the audio file itself stays on your device throughout.",
        ],
      },
    ],
    faqs: [
      { q: "Does converting AAC to MP3 lose quality?", a: "A little, because both formats are lossy. At 192–320 kbps the difference is very hard to hear." },
      { q: "Can I convert AAC files in bulk?", a: "Not yet – the converter handles one file at a time." },
      { q: "Can I convert AAC to WAV instead?", a: "Yes. Choose WAV as the output format for an uncompressed file for editing." },
    ],
    related: ["m4a-to-mp3", "wav-to-mp3", "flac-to-mp3", "ogg-to-mp3", "media-converter"],
    keywords: ["aac to mp3", "aac to mp3 converter", "convert aac to mp3", "aac to mp3 320kbps", "aac to mp3 free"],
  },
  {
    slug: "mov-to-gif",
    category: "media",
    name: "MOV to GIF",
    h1: "MOV to GIF Converter",
    title: "MOV to GIF Converter – iPhone & Mac Videos to GIF",
    updated: "2026-12-09",
    metaDescription:
      "Convert MOV to GIF online free. Turn short iPhone or Mac screen recordings into high-quality looping GIFs. Pick width and frame rate. No watermark, no upload.",
    short: "Turn short MOV clips into looping GIFs.",
    intro:
      "iPhone videos and Mac screen recordings are saved as MOV. Convert a short MOV clip into an animated GIF for chats, Discord, documentation or bug reports – choose the width and frame rate, and download a looping GIF without a watermark.",
    widget: { type: "media", from: "mov", to: "gif" },
    howTo: [
      "Add a short .mov clip (a few seconds is ideal).",
      "GIF is preselected. Choose width (320, 480 or 640 px) and 10 or 15 fps.",
      "Press “Convert” and download the GIF.",
    ],
    sections: [
      {
        heading: "High-quality GIF from MOV",
        paragraphs: [
          "The converter builds an optimized 256-color palette for each GIF, which keeps colors much more accurate than a generic palette. For the sharpest result choose 640 px and 15 fps; for a smaller file choose 320–480 px and 10 fps.",
        ],
      },
      {
        heading: "Mac screen recording to GIF",
        paragraphs: [
          "Screen recordings made with Shift-Command-5 on a Mac are MOV files. Convert them here to share a quick demo in a README, chat or support ticket. GIFs have no sound, and the whole clip is converted – trim long recordings first (QuickTime: Edit → Trim) to keep the GIF small.",
        ],
      },
      {
        heading: "Palette generation runs through FFmpeg, in the browser",
        paragraphs: [
          "Frame extraction and the per-GIF color palette are both built with FFmpeg compiled to WebAssembly, running in this browser tab. The ~30 MB engine loads once from a CDN; the MOV clip itself is never uploaded, which matters for a screen recording that might show private information.",
        ],
      },
    ],
    faqs: [
      { q: "Can I convert MOV to GIF on iPhone?", a: "Yes, in Safari. Short clips work best on a phone." },
      { q: "Does the GIF keep a transparent background?", a: "Transparency from MOV files is not guaranteed to be kept; expect a solid background." },
      { q: "Why is my GIF so big?", a: "GIF is an old, inefficient format. Use a shorter clip, a smaller width and 10 fps to reduce the size." },
    ],
    related: ["mp4-to-gif", "mov-to-mp4", "mov-to-mp3", "media-converter"],
    keywords: ["mov to gif", "mov to gif converter", "iphone video to gif", "mac screen recording to gif", "mov to gif no watermark"],
  },
  {
    slug: "wav-to-flac",
    category: "media",
    name: "WAV to FLAC",
    h1: "WAV to FLAC Converter",
    title: "WAV to FLAC Converter – Free Online, Lossless",
    updated: "2026-12-09",
    metaDescription:
      "Convert WAV to FLAC online free with no quality loss. Shrink WAV recordings and CD rips by about 40–60% while keeping every detail. No signup, no upload.",
    short: "Shrink WAV files losslessly as FLAC.",
    intro:
      "FLAC stores exactly the same audio as WAV in a much smaller file. Convert WAV to FLAC to save space on music, CD rips and recordings without losing any quality – right in your browser.",
    widget: { type: "media", from: "wav", to: "flac" },
    howTo: ["Add your .wav file.", "FLAC is preselected.", "Press “Convert” and download the FLAC file."],
    sections: [
      {
        heading: "Is WAV to FLAC lossless?",
        paragraphs: [
          "Yes. FLAC is lossless compression: when the FLAC is played or converted back to WAV, the audio is bit-for-bit identical. Files are typically 40–60% smaller than WAV, depending on the music.",
        ],
      },
      {
        heading: "Sample rate and bit depth",
        paragraphs: [
          "The converter keeps the sample rate and channels of your WAV, so a 44.1 kHz CD-quality file stays 44.1 kHz. 16-bit and 24-bit sources are stored losslessly; some 32-bit float WAVs may be saved at 24-bit, which FLAC supports at most.",
        ],
      },
      {
        heading: "WAV or FLAC: which is better?",
        paragraphs: [
          "The sound is the same. WAV is simpler and preferred by some editing software; FLAC is smaller and supports tags like artist and album. Use FLAC for your library and WAV while you are editing.",
        ],
      },
      {
        heading: "Compressed losslessly with FFmpeg, in your browser",
        paragraphs: [
          "The WAV-to-FLAC encoding runs through FFmpeg compiled to WebAssembly, directly in this browser tab. The engine (~30 MB) downloads once from a CDN and is cached afterward; your WAV file is never uploaded anywhere.",
        ],
      },
    ],
    faqs: [
      { q: "Will WAV to FLAC reduce quality?", a: "No. FLAC is lossless, so quality stays exactly the same." },
      { q: "How much smaller will the file be?", a: "Usually 40–60% smaller than the WAV." },
      { q: "Can I convert FLAC back to WAV?", a: "Yes. Add the FLAC file and choose WAV as the output." },
    ],
    related: ["flac-to-mp3", "wav-to-mp3", "mp3-to-wav", "m4a-to-wav", "media-converter"],
    keywords: ["wav to flac", "wav to flac converter", "convert wav to flac", "wav to flac lossless", "wav to flac free"],
  },
];
