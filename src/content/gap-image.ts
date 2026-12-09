import type { Tool } from "@/lib/types";

/** Image converter landing pages for formats the big image sites rank for, backed by the existing converter. */
export const gapImageTools: Tool[] = [
  {
    slug: "gif-to-jpg",
    category: "image",
    name: "GIF to JPG",
    h1: "GIF to JPG Converter",
    title: "GIF to JPG Converter Free – Bulk, No Upload",
    updated: "2026-12-09",
    metaDescription:
      "Change GIF to JPG free, in bulk. Animated GIFs save as a still JPG of the first frame; static GIFs convert at full color. Runs in your browser, no upload.",
    short: "Save GIF images as JPG.",
    intro:
      "Short answer: for an animated GIF, this saves its first frame as a still JPG — JPG can't hold motion. For a static GIF, the full image converts over with no quality change. Add one file or a whole folder; everything runs locally in your browser.",
    widget: { type: "image-convert", from: "gif", to: "jpg" },
    howTo: ["Add your .gif files.", "JPG is preselected.", "Press “Convert” and download, or “Download All” as ZIP."],
    sections: [
      {
        heading: "Changing an animated GIF to JPG keeps one frame, not the motion",
        paragraphs: [
          "JPG has no concept of animation, so converting here extracts the GIF's first frame and saves that as a regular still image. If the motion itself matters, keep the original .gif file alongside the JPG rather than replacing it.",
        ],
      },
      {
        heading: "An alternative to frame-extraction tools like ezgif",
        paragraphs: [
          "Sites built around splitting GIF frames one by one are solving a different problem — this page is for the simpler, far more common case of just needing one JPG out of a GIF, without picking through individual frames.",
        ],
      },
      {
        heading: "Why GIF files get rejected by upload forms",
        paragraphs: [
          "Document portals, print services and older web forms were built around JPG and PNG and often reject .gif outright, animated or not. A screenshot tool or a saved web image is the usual source of the file that needs converting here.",
        ],
      },
    ],
    faqs: [
      { q: "How do I change a GIF to JPG for free?", a: "Add the .gif file here, JPG is already selected as the output, press Convert, and download — no signup, nothing uploaded to a server." },
      { q: "Will my animated GIF stay animated after converting?", a: "No — JPG cannot store animation, so only the first frame is saved as a still image." },
      { q: "What happens to a transparent GIF?", a: "Transparent pixels turn white, since JPG has no transparency channel. Convert to PNG instead if you need to keep transparency." },
      { q: "Can I convert many GIF files to JPG at once?", a: "Yes — add multiple files and download the results together as a ZIP." },
    ],
    related: ["image-converter", "png-to-jpg", "webp-to-jpg", "tiff-to-jpg", "compress-jpg"],
    keywords: ["gif to jpg", "change from gif to jpg", "gif to jpg convert", "online gif to jpg converter", "change gif to jpg free"],
  },
  {
    slug: "tiff-to-jpg",
    category: "image",
    name: "TIFF to JPG",
    h1: "TIFF to JPG Converter",
    title: "Transfer TIFF to JPG Free – Bulk, High Quality",
    updated: "2026-12-09",
    metaDescription:
      "Convert TIFF to JPG online free in high quality. Turn large TIF scans and camera files into small JPG images for email and upload. Bulk, no signup.",
    short: "Turn large TIFF scans into small JPGs.",
    intro:
      "Short answer: add your .tif or .tiff files above, keep JPG selected at 90% quality, press Convert, and each scan or camera file downloads at roughly 5-10% of its original size with no visible change on screen. TIFF (.tif, .tiff) files from scanners and cameras are big, and many websites and upload forms won't take them at all.",
    widget: { type: "image-convert", from: "tiff", to: "jpg" },
    howTo: ["Add your .tif or .tiff files.", "JPG is preselected; keep quality at 90% for print-like results.", "Press “Convert” and download."],
    sections: [
      {
        heading: "Why TIFF scans end up so large",
        paragraphs: [
          "TIFF usually stores images without lossy compression, which is ideal for archiving and printing but produces files of 10–100 MB. A JPG at 90% quality typically looks the same on screen at 5–10% of the size, which is why TIFF almost never survives contact with email attachments or web upload limits.",
        ],
      },
      {
        heading: "Multi-page TIFF files from a scanner",
        paragraphs: [
          "Scanners sometimes save several pages in one TIFF. This converter saves the first page as JPG. For multi-page documents you want to keep together as pages, scan or save to PDF instead and use the PDF tools to manage them.",
        ],
      },
      {
        heading: "An alternative to installing a desktop TIFF viewer",
        paragraphs: [
          "Windows doesn't always open .tiff files in its default Photos app, which is why people often go looking for a TIFF viewer or codec pack just to see the image. Converting to JPG here sidesteps that entirely — once it's a .jpg, it opens in literally anything.",
        ],
      },
    ],
    faqs: [
      { q: "Can I convert TIFF to JPG without losing quality?", a: "Use 90–100% quality – the difference is not visible in normal viewing – or choose PNG for fully lossless output." },
      { q: "Does it support .tif and .tiff?", a: "Yes, both extensions are supported." },
      { q: "Can I convert many TIFF files at once?", a: "Yes. Add multiple files and download them together as a ZIP." },
    ],
    related: ["image-converter", "compress-jpg", "gif-to-jpg", "bmp-to-jpg", "jpg-to-pdf"],
    keywords: ["tiff to jpg", "transfer tiff to jpg", "change tiff to jpg", "tiff to jpg converter", "how to change from tiff to jpg"],
  },
  {
    slug: "bmp-to-jpg",
    category: "image",
    name: "BMP to JPG",
    h1: "BMP to JPG Converter",
    title: "BMP to JPG Converter – Free Online, Reduce Size",
    updated: "2026-12-09",
    metaDescription:
      "Convert BMP to JPG online free. Shrink large uncompressed BMP bitmaps into small JPG images that every app and website accepts. Bulk, no signup, no upload.",
    short: "Shrink BMP bitmaps into small JPGs.",
    intro:
      "BMP is an old, uncompressed Windows bitmap format – a single screenshot can be several megabytes. Convert BMP to JPG to make it up to 90% smaller and accepted everywhere.",
    widget: { type: "image-convert", from: "bmp", to: "jpg" },
    howTo: ["Add your .bmp files.", "JPG is preselected.", "Press “Convert” and download, or get all files as a ZIP."],
    sections: [
      {
        heading: "Why BMP files are so large in the first place",
        paragraphs: [
          "BMP stores every pixel with essentially no compression, which was fine on 1990s Windows PCs but produces files far bigger than any modern format for the same image. A photo that would be 500 KB as JPG can easily be 5–10 MB as BMP, purely from the format, not the content.",
          "That size is also why BMP rarely survives contact with the modern web: most upload forms, CMS platforms and messaging apps either reject .bmp outright or silently convert it, which is the usual reason people end up looking for a converter in the first place.",
        ],
      },
      {
        heading: "BMP to JPG or PNG?",
        paragraphs: [
          "For photos, JPG gives the smallest files by a wide margin. For screenshots and graphics with text or sharp UI edges, choose PNG in the “Convert to” list instead – it is lossless and keeps text perfectly sharp while still being much smaller than the original BMP.",
        ],
      },
      {
        heading: "Clearing out a whole folder of old BMPs at once",
        paragraphs: [
          "If you've found a folder full of .bmp files from an old backup or an exported archive, add them all in one go rather than one at a time — the ZIP download at the end keeps every converted JPG together, so a folder that was several hundred megabytes of BMP often comes back under 10% of that size as JPG.",
        ],
      },
    ],
    faqs: [
      { q: "How much smaller will my file be?", a: "Usually 80–95% smaller as JPG, depending on the image." },
      { q: "Can I convert many BMP files at once?", a: "Yes. Add them all and download a ZIP." },
      { q: "Why won't this website accept my BMP file?", a: "Most upload forms and content platforms only accept JPG, PNG or WebP. Converting to JPG here is usually the quickest fix." },
      { q: "Will text in a BMP screenshot stay sharp after converting?", a: "Choose PNG rather than JPG for screenshots with text – PNG is lossless, so sharp edges and small text stay crisp, while JPG can introduce slight blur around hard edges." },
    ],
    related: ["image-converter", "png-to-jpg", "tiff-to-jpg", "compress-jpg"],
    keywords: ["bmp to jpg", "bmp to jpg converter", "convert bitmap to jpg", "bmp file too large", "bmp to jpeg online"],
  },
  {
    slug: "jpg-to-avif",
    category: "image",
    name: "JPG to AVIF",
    h1: "JPG to AVIF Converter",
    title: "JPG to AVIF Converter – Free Online, Bulk",
    updated: "2026-12-09",
    metaDescription:
      "Convert JPG to AVIF online free. Bulk convert and compress photos into AVIF, the next-gen format that is often half the size of JPG. No signup, no upload.",
    short: "Make JPG photos much smaller as AVIF.",
    intro:
      "AVIF is a modern image format that usually makes photos far smaller than JPG at the same visible quality – ideal for faster websites and online shops. Convert one or many JPG files to AVIF in your browser and download them as a ZIP.",
    widget: { type: "image-convert", from: "jpg", to: "avif" },
    howTo: [
      "Add your .jpg or .jpeg files.",
      "AVIF is preselected. Adjust the quality slider to compress more or less.",
      "Press “Convert” and download, or “Download All” as ZIP.",
    ],
    sections: [
      {
        heading: "How much smaller is AVIF than JPG?",
        paragraphs: [
          "For typical photos, an AVIF file is often 30–50% smaller than a JPG that looks the same. The exact saving depends on the picture: smooth areas such as sky and skin compress best, very detailed or noisy photos save less.",
        ],
      },
      {
        heading: "Bulk JPG to AVIF and compress",
        paragraphs: [
          "Add a whole folder of JPGs at once; every image uses the same quality setting. 70–80% suits most website photos, lower values give even smaller files. AVIF encoding is heavier than JPG, so large photos can take a few seconds each – the work happens on your own device, not on a server.",
        ],
      },
      {
        heading: "Where can AVIF be used?",
        paragraphs: [
          "Current versions of Chrome, Edge, Firefox and Safari display AVIF, and many website builders and CDNs accept it. Some older apps, email clients and upload forms still only take JPG or PNG – keep your originals, or use WebP when you need wider support.",
        ],
      },
    ],
    faqs: [
      { q: "Is AVIF better than WebP?", a: "AVIF usually compresses photos a bit better than WebP, while WebP encodes faster and works in slightly more older software. Both are much smaller than JPG." },
      { q: "Can I convert many JPGs to AVIF at once?", a: "Yes. Add as many files as you like and download them together as a ZIP." },
      { q: "Will converting JPG to AVIF improve quality?", a: "No. Converting can’t add detail that the JPG already lost; it only makes the file smaller." },
    ],
    related: ["png-to-avif", "avif-to-jpg", "jpg-to-webp", "compress-jpg", "image-converter"],
    keywords: ["jpg", "jpeg", "avif", "convert", "compress", "next-gen"],
  },
  {
    slug: "png-to-avif",
    category: "image",
    name: "PNG to AVIF",
    h1: "PNG to AVIF Converter",
    title: "PNG to AVIF Converter Free – Keeps Transparency",
    updated: "2026-12-09",
    metaDescription:
      "Convert PNG to AVIF online free and keep transparent backgrounds. Shrink large PNG graphics and screenshots for faster websites. Bulk convert, no upload.",
    short: "Shrink PNGs into AVIF and keep transparency.",
    intro:
      "Short answer: add your .png files, keep AVIF selected, pick a quality level, press Convert, and AVIF files download with transparency fully intact — PNG is lossless but often needlessly large, and AVIF typically cuts that size by 50% or more for logos and graphics.",
    widget: { type: "image-convert", from: "png", to: "avif" },
    howTo: [
      "Add your .png files.",
      "AVIF is preselected. Choose the quality (higher keeps more detail).",
      "Press “Convert” and download the AVIF files or a ZIP.",
    ],
    sections: [
      {
        heading: "PNG to AVIF with a transparent background",
        paragraphs: [
          "AVIF supports an alpha channel, so transparent areas of your PNG stay transparent in the AVIF file. That makes it a good replacement for PNG cut-outs and logos on modern websites.",
        ],
      },
      {
        heading: "Lossless or lossy?",
        paragraphs: [
          "This converter creates lossy AVIF files, which is what makes them so small. At high quality settings the difference is hard to see for photos and graphics. For screenshots with small text or pixel art where every pixel must stay exact, keep the original PNG.",
        ],
      },
    ],
    faqs: [
      { q: "Does PNG to AVIF keep transparency?", a: "Yes. Transparent pixels stay transparent." },
      { q: "PNG to AVIF or WebP?", a: "AVIF usually gives smaller files; WebP encodes faster and is supported by a few more older apps. Both keep transparency." },
      { q: "Can I convert PNG to AVIF in bulk?", a: "Yes. Add many PNGs at once and download them as a ZIP." },
    ],
    related: ["jpg-to-avif", "avif-to-png", "png-to-webp", "compress-png", "image-converter"],
    keywords: ["png to avif", "convert png to avif", "png to avif converter", "png to avif transparent", "png to avif online"],
  },
];
