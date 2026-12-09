import type { Tool } from "@/lib/types";

const UPDATED = "2026-12-09";

const pdfPrivacyFaq = {
  q: "Is my PDF uploaded to a server?",
  a: "No. The file is opened and edited by your own browser and never leaves your device, which is what matters for contracts, invoices, medical records and anything else you would not email to a stranger.",
};

export const officeTools: Tool[] = [
  {
    slug: "add-page-numbers-to-pdf",
    category: "pdf",
    name: "Add Page Numbers to PDF",
    h1: "Add Page Numbers to a PDF",
    title: "Add Page Numbers to PDF Free – Any Position, No Upload",
    updated: UPDATED,
    metaDescription:
      "Add page numbers to a PDF online free. Pick the position and style, skip the cover, start from any number. Runs in your browser, nothing uploaded.",
    short: "Number the pages of a PDF in one step.",
    intro:
      "Short answer: add your PDF, choose where the numbers sit and what number to start from, tick \"Skip the first page\" if there's a cover, press Add Page Numbers, and the numbered file downloads — no PDF editor needed, nothing uploaded.",
    widget: { type: "pdf", action: "page-numbers" },
    howTo: [
      "Add your PDF.",
      "Choose where the numbers go and how they should read.",
      "Set the starting number, and tick “Skip the first page” if the PDF opens with a cover.",
      "Press “Add Page Numbers” and download the file.",
    ],
    sections: [
      {
        heading: "Where to put the numbers",
        list: [
          "Bottom centre – the default for reports, essays and anything that will be printed and stapled.",
          "Bottom right – better for documents printed single-sided and filed in a binder, where the right edge is what you flick through.",
          "Top right – common in legal and corporate documents, where the footer is already taken by a disclaimer.",
          "Bottom left – useful when the bottom right carries a logo or a signature block.",
        ],
      },
      {
        heading: "Starting from a number other than 1",
        paragraphs: [
          "If the PDF is one part of a longer document – the second half of a report, or a chapter that follows a fifty-page introduction – set the start number so the pages carry on from where the previous file ended. Everything after it increments from there.",
          "Ticking “Skip the first page” leaves the cover clean and begins numbering on the page after it, which is how most reports and dissertations are laid out.",
        ],
      },
      {
        heading: "What this does to the file",
        paragraphs: [
          "The numbers are drawn onto each page as real text in Helvetica, not stamped on as an image, so they stay crisp at any zoom and print sharply. The rest of the page is untouched: existing text stays selectable and searchable, and the file size barely moves.",
        ],
      },
      {
        heading: "Numbers drawn locally with pdf-lib",
        paragraphs: [
          "This page uses pdf-lib to read, number and re-save the PDF entirely inside your browser tab. Nothing is uploaded and nothing is stored on a server — the file goes from your device back to your device, with only the page numbers added.",
        ],
      },
    ],
    faqs: [
      pdfPrivacyFaq,
      {
        q: "Can I skip the cover page?",
        a: "Yes. Tick “Skip the first page” and numbering starts on page two, with that page shown as 1 unless you set a different start number.",
      },
      {
        q: "Can I start numbering from a number other than 1?",
        a: "Yes – type it into “Start at”. This is the usual way to number a document that continues from an earlier file.",
      },
      {
        q: "Will the numbers cover up my content?",
        a: "They sit in the page margin, about a centimetre from the edge. On a page whose content already runs into the margin, choose a different position.",
      },
      {
        q: "Is there a page or file size limit?",
        a: "PDFs up to 100 MB can be opened, with no limit on the number of pages.",
      },
    ],
    related: ["pdf-tools", "merge-pdf", "watermark-pdf", "organize-pdf", "pdf-compressor"],
    keywords: ["add page numbers to pdf", "add page numbers to pdf free", "pdf page numbering online", "number pdf pages", "add page numbers no upload"],
  },
  {
    slug: "watermark-pdf",
    category: "pdf",
    name: "Watermark PDF",
    h1: "Add a Watermark to a PDF",
    title: "Watermark PDF Free – DRAFT, CONFIDENTIAL, Any Text",
    updated: UPDATED,
    metaDescription:
      "Add a text watermark to every page of a PDF online free. Diagonal or straight, three strengths, any wording. Runs in your browser – the file is never uploaded.",
    short: "Stamp text across every page of a PDF.",
    intro:
      "Short answer: type the word to stamp (DRAFT, CONFIDENTIAL, a client name), pick diagonal or straight and a strength, press Add Watermark, and every page downloads with the stamp applied — the PDF is edited on your own device and never uploaded.",
    widget: { type: "pdf", action: "watermark" },
    howTo: [
      "Add your PDF.",
      "Type the text you want stamped on every page.",
      "Choose diagonal or across the middle, and how strong the stamp should be.",
      "Press “Add Watermark” and download the file.",
    ],
    sections: [
      {
        heading: "What people stamp, and why",
        list: [
          "DRAFT – so a version circulated for comment is never mistaken for the final one.",
          "CONFIDENTIAL – on anything that should not be forwarded outside a company or a case.",
          "A client or company name – on a proposal or a set of photographs sent before payment.",
          "SPECIMEN or SAMPLE – on a template or an example document, so it cannot be passed off as real.",
          "A date or version – on documents that get reissued, so the right copy is obvious at a glance.",
        ],
      },
      {
        heading: "Choosing a strength",
        paragraphs: [
          "A watermark has to be readable without making the document hard to read. Light is enough when the page is mostly white space and the stamp is a formality. Medium is the usual choice and stays legible on a dense page. Strong is for when the point is to discourage someone from using the file as it is.",
          "The stamp is drawn over the page rather than behind it, so it is always visible – but it keeps a low opacity so the text underneath can still be read, selected and searched.",
        ],
      },
      {
        heading: "What a watermark does and does not do",
        paragraphs: [
          "A watermark marks a document; it does not lock it. Anyone with a PDF editor can remove one, so treat it as a clear label rather than as protection. If a file genuinely must not be opened or altered by others, it needs a password or a rights-managed system, which is a different job from this.",
        ],
      },
      {
        heading: "Stamped locally with pdf-lib, nothing uploaded",
        paragraphs: [
          "The watermark is drawn onto each page using pdf-lib, running entirely in your browser tab. The file is read, stamped and re-saved on your own device — nothing is sent to a server and nothing is stored anywhere.",
        ],
      },
    ],
    faqs: [
      pdfPrivacyFaq,
      {
        q: "Can I watermark only some pages?",
        a: "Not here – the stamp goes on every page. To mark a subset, extract those pages first, watermark them, and merge them back in.",
      },
      {
        q: "Can the watermark be removed?",
        a: "Yes, by anyone with a PDF editor. A watermark is a label, not a lock. For a file that must not be altered, you need a password or rights management instead.",
      },
      {
        q: "Can I use an image or a logo as the watermark?",
        a: "Not yet – this stamps text. Text stays sharp at any zoom and keeps the file small, which is why it covers most cases.",
      },
      {
        q: "Does the text under the watermark stay searchable?",
        a: "Yes. The stamp is drawn on top of the page without touching what is already there, so the original text can still be selected, copied and searched.",
      },
    ],
    related: ["pdf-tools", "add-page-numbers-to-pdf", "merge-pdf", "split-pdf", "pdf-compressor"],
    keywords: ["watermark pdf", "add watermark to pdf free", "pdf watermark online", "stamp text on pdf", "confidential watermark pdf"],
  },
  {
    slug: "remove-audio-from-video",
    category: "media",
    name: "Remove Audio from Video",
    h1: "Remove Audio from a Video",
    title: "How to Remove Audio from Video Free – Mute, No Upload",
    updated: UPDATED,
    metaDescription:
      "Remove audio from a video online free. Mute MP4, MOV, AVI, WebM or MKV with no re-encoding, so the picture keeps its original quality. Nothing is uploaded.",
    short: "Strip the sound out of a video, losslessly.",
    intro:
      "Short answer: add your video, press Remove Audio, and a silent version downloads in seconds — the picture is copied through untouched rather than re-encoded, so there's no quality loss, and nothing is uploaded to a server.",
    widget: { type: "video-mute" },
    howTo: [
      "Add your video file.",
      "Play it back if you want to check you have the right clip.",
      "Press “Remove Audio”.",
      "Download the silent video.",
    ],
    sections: [
      {
        heading: "Why people mute a video",
        list: [
          "Background noise, wind or chatter spoils an otherwise good clip.",
          "A social post will have its own music added, and the original sound would clash.",
          "Copyrighted music in the background would get the upload blocked or muted automatically.",
          "A screen recording captured microphone audio that was never meant to be shared.",
          "A silent clip is going into a presentation or a looping display.",
        ],
      },
      {
        heading: "Nothing is re-encoded",
        paragraphs: [
          "Removing a track is not the same as converting a file. The video stream is copied across untouched and only the audio is left out, so the result is identical to the source frame for frame, finishes in seconds whatever the length, and comes back in the same format you put in.",
          "Dropping the audio also makes the file a little smaller – usually a few percent, since the picture is what takes up the space.",
        ],
      },
      {
        heading: "Keeping the sound separately",
        paragraphs: [
          "If you want the audio as well as a silent video, extract it first with the video-to-MP3 tool and then mute the video here. That gives you the two tracks as separate files, which is the usual starting point for re-cutting a clip in an editor.",
        ],
      },
      {
        heading: "Muted with FFmpeg, inside your browser tab",
        paragraphs: [
          "Muting runs through FFmpeg compiled to WebAssembly, directly in this browser tab. The engine (about 30 MB) downloads once from a CDN and is cached afterward; videos up to 500 MB are supported, and the file never leaves your device.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does removing the audio reduce the video quality?",
        a: "No. The video stream is copied rather than re-encoded, so the picture you get back is identical to the original, frame for frame.",
      },
      {
        q: "Is my video uploaded to a server?",
        a: "No. It is muted by your own browser and never leaves your device.",
      },
      {
        q: "What format do I get back?",
        a: "The same one you put in – an MP4 stays an MP4, a MOV stays a MOV, with the picture untouched.",
      },
      {
        q: "Can I keep the audio as a separate file?",
        a: "Yes, but as a second step: extract it with the video-to-MP3 tool first, then mute the video here.",
      },
      {
        q: "How long does it take?",
        a: "Seconds, however long the video is, because nothing is re-encoded.",
      },
    ],
    related: ["video-to-mp3", "compress-video", "trim-video", "media-converter", "mp4-to-mp3"],
    keywords: ["remove audio from video", "how to remove audio from video", "mute video online free", "strip audio from video", "remove sound from video"],
  },
];
