import type { Tool } from "@/lib/types";

interface PdfTargetPage {
  kb: number;
  metaDescription: string;
  uses: string[];
  intro: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
  faqs: { q: string; a: string }[];
}

/**
 * One entry per target size. The sizes are not variations on a theme: at 100KB almost every
 * document has to be rasterized, while at 1MB a lossless re-save is usually enough and the text
 * stays selectable. Each page is written about the size it is actually for, so they do not read
 * as the same page with a number swapped.
 */
const pdfTargets: PdfTargetPage[] = [
  {
    kb: 100,
    metaDescription: "Compress a PDF to 100KB free. A tight limit \u2013 works for 1\u20133 page scans. Scan tips that actually get you there, and an honest answer when it cannot fit.",
    uses: [
      "Government exam application forms",
      "Older university and board portals",
      "Single-page ID or signature uploads",
      "Portals that cap each document separately",
    ],
    intro:
      "100KB is a tight limit for a PDF. Add your file and the tool works down through progressively stronger settings and keeps the clearest version that lands at 100KB or below, then shows you the real size it reached. Free, no signup, and the file never leaves your device.",
    sections: [
      {
        heading: "What actually fits in 100KB",
        paragraphs: [
          "Be realistic about this one. A one to three page scanned certificate or ID can reach 100KB and stay readable. A ten-page scanned document cannot — not at any setting, not with any tool. If yours is long, split it and upload the pages the form actually asks for.",
          "Text-only PDFs exported from Word are the easy case: they often drop under 100KB from structural optimization alone, with the text still selectable. It is scans and photographed documents that struggle.",
        ],
      },
      {
        heading: "Fix the scan before you compress it",
        paragraphs: [
          "At this limit, what you feed in matters more than the compression setting. Scanning a certificate in grayscale instead of colour cuts the file to roughly a third before any compression runs, and a black-ink-on-white document loses nothing by it.",
          "Scan at 200 DPI, not 600. A certificate at 600 DPI is nine times the pixel data of 200 DPI and no more readable on a screen. And crop the white margins: empty space still costs bytes once the page is rasterized.",
          "A phone photo of a document is the worst input — it carries camera noise across the whole frame, and noise is expensive to compress. If you only have a phone, use its built-in document scan mode, which flattens and thresholds the page first.",
        ],
      },
      {
        heading: "At 100KB your text becomes an image",
        paragraphs: [
          "To reach 100KB the tool almost always has to re-render each page as a compressed image. That shrinks scans dramatically, but afterwards the text can no longer be selected, searched or read by a screen reader. For a scanned certificate that was already a picture, you lose nothing. For a document that had real text, you have traded something away.",
          "If the form will accept a slightly larger file, 200KB often keeps far more quality for very little extra size.",
        ],
      },
    ],
    faqs: [
      { q: "Can every PDF be compressed to 100KB?", a: "No, and any tool that claims otherwise is not telling you the truth. Short documents of one to three pages usually can. Long scanned documents cannot reach 100KB while staying readable. This tool shows you the size it actually reached rather than pretending it succeeded." },
      { q: "Why is my scanned PDF so much bigger than a Word PDF?", a: "A Word export stores letters as text instructions, which are tiny. A scan stores a photograph of the page, including the paper texture and any shadow. The same one-page document can be 40KB as text and 4MB as a scan." },
      { q: "Should I scan in colour or black and white for a 100KB limit?", a: "Grayscale, unless the document has a colour seal or photo that must stay in colour. Grayscale cuts the size to roughly a third with no loss on a black-ink document." },
      { q: "My PDF is 5 pages and will not fit. What now?", a: "Split it and upload only the pages the form asks for, or remove blank and duplicate pages first. Five full scanned pages in 100KB would be unreadable even if it technically fit." },
      { q: "Is my PDF uploaded to a server?", a: "No. The compression runs in your browser and the file stays on your device." },
    ],
  },
  {
    kb: 200,
    metaDescription: "Compress a PDF to 200KB free \u2013 the most common form limit, and a workable one. Keeps text selectable when it can. No signup, no upload, works on mobile.",
    uses: [
      "Online job portals and recruitment forms",
      "Scholarship and admission document uploads",
      "Visa and immigration application portals",
      "Insurance claim and tax portal uploads",
    ],
    intro:
      "200KB is the most common PDF upload limit on forms, and it is a workable one. Add your file: the tool tries the gentlest compression first and only goes stronger when it has to, so you keep the clearest version that still fits under 200KB. Free, no signup, nothing uploaded.",
    sections: [
      {
        heading: "Why 200KB is the comfortable limit",
        paragraphs: [
          "Unlike a 100KB cap, 200KB leaves enough room that a one to five page scan comes out genuinely readable. Certificates, ID cards, mark sheets and signed forms all fit at a quality you would be happy to submit.",
          "It is also the point where a text-based PDF frequently needs no image compression at all — a lossless structural re-save gets it under the limit and the text stays selectable and searchable on the other side.",
        ],
      },
      {
        heading: "Merge first, then compress",
        paragraphs: [
          "When a portal wants several documents in one file, the order matters. Combine them with Merge PDF first and compress the merged file once. Compressing each document separately and merging afterwards gives you a worse result at the same total size, because each file gets squeezed without knowing about the others.",
          "If you only have photos of the documents rather than PDFs, turn them into a single PDF with JPG to PDF first, then compress that.",
        ],
      },
      {
        heading: "When the form rejects a file that looks fine",
        paragraphs: [
          "Some portals measure in different units, so a file at 200,000 bytes passes one check and fails another that wants 200 × 1024 bytes. If a file right at the line gets rejected, aim a little lower — 190KB clears both readings.",
          "A handful of government portals also refuse PDFs above a page count, or ones where the text is not selectable. If yours is rejected for that reason, use Low compression instead of a target size, which keeps the text intact.",
        ],
      },
    ],
    faqs: [
      { q: "How do I compress a PDF to 200KB for free?", a: "Add your PDF above — the target is already set to 200KB — and press “Compress PDF”. The final size is shown before you download. No signup or payment." },
      { q: "Will my text still be selectable at 200KB?", a: "Often yes. If a lossless re-save alone gets the file under 200KB, the text is untouched. If the file needs image compression to fit, the text becomes part of the image. The tool tries lossless first every time." },
      { q: "I have four documents to upload as one file. What is the best order?", a: "Merge them into one PDF first, then compress the merged file once. Compressing each one separately first produces a lower-quality result at the same final size." },
      { q: "The portal says my 200KB file is too large. Why?", a: "Some portals count 200KB as 200 × 1024 bytes and some as 200,000. Target about 190KB and it will pass either check." },
      { q: "Does it work on my phone?", a: "Yes, in Chrome and Safari on Android and iPhone. The page needs internet to load once; the compression itself runs on your device." },
    ],
  },
  {
    kb: 500,
    metaDescription: "Compress a PDF to 500KB free. At this limit a lossless re-save usually does it, so your text stays selectable and searchable. No signup, nothing uploaded.",
    uses: [
      "Corporate email servers with strict attachment limits",
      "Course and assignment submission portals",
      "Client deliverables sent by email",
      "Multi-page reports and signed contracts",
    ],
    intro:
      "500KB is a generous limit for a PDF, and that changes what this tool does. For most documents a lossless re-save is enough to get under it, which means the text stays selectable and searchable. Add your file and the tool only reaches for image compression if it genuinely has to.",
    sections: [
      {
        heading: "At 500KB you usually keep real text",
        paragraphs: [
          "This is the practical difference between 500KB and the tighter limits. Rebuilding the PDF structure drops unused objects and rewrites the cross-reference table without changing a single pixel of how the pages look. For a text report, a contract, or a 20-page document exported from Word or Google Docs, that alone routinely lands under 500KB.",
          "When it does, nothing is traded away: the text can still be selected, searched, copied and read aloud by a screen reader. That is worth more than it sounds for a document someone else has to work with.",
        ],
      },
      {
        heading: "Work out why your PDF is large",
        paragraphs: [
          "If a document is unexpectedly big, it is almost always one of three things. Scanned pages — every page is a photograph. Embedded photos at full camera resolution, where a 4000-pixel-wide image sits inside a page that displays it at 600 pixels. Or embedded font subsets duplicated across a document assembled from several sources.",
          "The first two are what compression addresses. The third is fixed by the structural re-save, which is the step this tool always runs first.",
        ],
      },
      {
        heading: "Multi-page documents at 500KB",
        paragraphs: [
          "A 20-page text document fits comfortably. A 20-page scanned document does not, and will need image compression to reach 500KB — which is still a far better outcome than the same scan squeezed into 100KB.",
          "For a mixed document, where a few scanned pages sit among text pages, consider splitting out the scanned pages, compressing those, and merging the result back. You keep selectable text everywhere except the pages that were never text to begin with.",
        ],
      },
    ],
    faqs: [
      { q: "Will a 500KB target keep my text selectable?", a: "Usually, yes. The tool tries a lossless structural optimization first, and for most text documents that is enough to get under 500KB without touching the images or text at all." },
      { q: "My 30-page report is 6MB. Can it reach 500KB?", a: "If it is a text report, almost certainly, and losslessly. If those 30 pages are scans, it will need image compression and the text will become part of the image." },
      { q: "What makes a PDF large in the first place?", a: "Scanned pages, photos embedded at full camera resolution rather than at display size, and duplicated embedded fonts in documents assembled from several sources." },
      { q: "Is 500KB small enough for email?", a: "For nearly every mail server, yes. Attachment limits are typically 10MB to 25MB; 500KB is well clear of even the strictest corporate filters." },
      { q: "Is anything uploaded?", a: "No. Your PDF is processed in your browser and never sent to a server." },
    ],
  },
  {
    kb: 1024,
    metaDescription: "Compress a PDF to 1MB free, usually with no quality loss at all. Also explains why a 5-page PDF became 8MB in the first place. No signup, no upload.",
    uses: [
      "Email attachments and shared drive uploads",
      "Portfolio and design document sharing",
      "CMS and website media library uploads",
      "Long reports, proposals and manuals",
    ],
    intro:
      "1MB is a roomy limit, so the usual question here is not how to squeeze a document but why it got so big. Add your PDF: the tool starts with a lossless rebuild, which for most documents is already enough to get under 1MB with the text fully intact.",
    sections: [
      {
        heading: "Lossless almost always does it",
        paragraphs: [
          "At a 1MB target, image compression is the exception rather than the rule. Rebuilding the file structure removes unreferenced objects and consolidates the cross-reference data without altering a single page, and that routinely takes a bloated export down by half or more.",
          "If your document is mostly text with a few images, expect it to fit at full quality, with selectable text, searchable content and working links on the other side.",
        ],
      },
      {
        heading: "Why a short document became 8MB",
        paragraphs: [
          "The usual culprit is a photo placed at full resolution. A 12-megapixel phone photo dropped into a page is still 12 megapixels inside the PDF, even though the page displays it at a fraction of that. Five of those and you have an 8MB file from a five-page document.",
          "Design tools are the other common source: exporting with “high quality print” settings embeds every image at 300 DPI and every font in full, which is correct for a printer and wasteful for something that will only ever be read on screen.",
        ],
      },
      {
        heading: "1MB, 1 MB and 1 MiB are not the same number",
        paragraphs: [
          "A system that reads 1MB as 1,000,000 bytes and one that reads it as 1,048,576 bytes disagree by about 5%, which is enough to fail a file sitting right at the line. This tool targets the smaller of the two, so a file it reports as fitting will pass either check.",
          "If an upload still refuses a file just under the limit, aim for 950KB instead and the ambiguity goes away.",
        ],
      },
    ],
    faqs: [
      { q: "Can I compress a PDF to 1MB without losing quality?", a: "In most cases, yes. A lossless structural rebuild is usually enough at this target, which means no visible change at all and the text stays selectable and searchable." },
      { q: "Why is my PDF 8MB when it is only five pages?", a: "Almost always a full-resolution photo on a page. A 12-megapixel image stays 12 megapixels inside the PDF regardless of how small it appears on the page." },
      { q: "Should I use a target size or a compression level?", a: "Use the 1MB target if you have a hard limit to meet. Use “Low” if you simply want a smaller file and want to be certain nothing is rasterized." },
      { q: "Does 1MB mean 1,000 KB or 1,024 KB?", a: "It depends on the system reading it, which is why files on the line sometimes get rejected. This tool uses the smaller figure, so its results pass either interpretation." },
      { q: "Does the file leave my device?", a: "No. Everything runs in your browser." },
    ],
  },
];

function targetSizePage(page: PdfTargetPage): Tool {
  const { kb, uses, intro, sections, faqs, metaDescription } = page;
  const label = kb >= 1024 ? `${kb / 1024}MB` : `${kb}KB`;
  return {
    slug: `compress-pdf-to-${label.toLowerCase()}`,
    category: "pdf",
    name: `Compress PDF to ${label}`,
    h1: `Compress PDF to ${label}`,
    title: `Compress PDF to ${label} Free – For Forms & Portals`,
    updated: "2026-12-09",
    metaDescription,
    short: `Shrink a PDF to under ${label} for upload limits.`,
    intro,
    widget: { type: "pdf", action: "compress", targetKB: kb },
    howTo: [
      "Add your PDF.",
      `The target is set to ${label}. You can change it if your form has a different limit.`,
      "Press “Compress PDF”. The tool tries several levels and keeps the best one under the limit.",
      "Check the result size and download.",
    ],
    sections: [{ heading: `Where a ${label} limit is common`, list: uses }, ...sections],
    faqs,
    related: ["pdf-compressor", "compress-pdf-to-100kb", "compress-pdf-to-200kb", "compress-pdf-to-500kb", "compress-pdf-to-1mb", "merge-pdf", "jpg-to-pdf"].filter(
      (s) => s !== `compress-pdf-to-${label.toLowerCase()}`,
    ),
    keywords: [
      `compress pdf to ${label.toLowerCase()}`,
      `compress pdf to ${label.toLowerCase()} online`,
      `compress pdf to ${label.toLowerCase()} free`,
      `how to compress pdf to ${label.toLowerCase()}`,
      `reduce pdf size to ${label.toLowerCase()}`,
    ],
  };
}

export const pdfTools: Tool[] = [
  {
    slug: "pdf-tools",
    category: "pdf",
    name: "PDF Toolkit",
    h1: "PDF Toolkit",
    title: "Free Online PDF Tools – Compress, Merge, Split, Convert",
    updated: "2026-12-09",
    metaDescription:
      "Free online PDF tools, all in one place: compress, merge, split, rotate, extract, delete, reorder pages, and convert PDF to/from JPG or PNG. In-browser only.",
    short: "Compress, merge, split and convert PDF files.",
    intro:
      "Short answer: pick a task below — Compress, Merge, Split, PDF to JPG and more — then add your file and go. Every tool here runs with pdf-lib and PDF.js directly in your browser, so documents are never uploaded to a server.",
    widget: { type: "pdf", toolkit: true, action: "compress" },
    primary: true,
    howTo: [
      "Choose a task, such as Compress, Merge or PDF to JPG.",
      "Add your PDF or image files.",
      "Set the options for that task.",
      "Press the action button and download the result.",
    ],
    sections: [
      {
        heading: "What you can do with the PDF Toolkit",
        list: [
          "Compress PDF: reduce file size with three levels or a target size.",
          "Merge PDF: combine several PDFs into one, in the order you choose.",
          "Split PDF: save each page separately, or split by page ranges.",
          "JPG to PDF: turn photos and scans into a single PDF.",
          "PDF to JPG / PNG: save each page as an image.",
          "Rotate, extract, delete and reorder pages.",
        ],
      },
      {
        heading: "Privacy",
        paragraphs: [
          "PDF processing uses pdf-lib and Mozilla’s PDF.js running inside your browser. Files are read from your device, processed in memory and offered back to you as downloads. Nothing is uploaded or stored on our side.",
        ],
      },
    ],
    faqs: [
      { q: "Are the PDF tools free?", a: "Yes, all PDF tools are free and need no account." },
      { q: "Can I edit password-protected PDFs?", a: "Encrypted PDFs cannot be processed. Remove the password in your PDF reader first, if you are allowed to." },
      { q: "What is the maximum file size?", a: "PDFs up to 100 MB can be opened. Very large files may be slow on phones." },
      { q: "Will PDF to Word be added?", a: "PDF to Word, Word to PDF and PDF to Excel are planned for a future update." },
    ],
    related: ["pdf-to-png", "organize-pdf", "rotate-pdf", "pdf-compressor", "merge-pdf", "split-pdf", "pdf-to-jpg"],
    keywords: ["online pdf tools", "free online pdf tools", "converter pdf tools", "pdf tools online", "pdf toolkit"],
  },
  {
    slug: "pdf-compressor",
    category: "pdf",
    name: "PDF Compressor",
    h1: "PDF Compressor",
    title: "Free PDF Compressor Online – 100KB, 200KB, 1MB Targets",
    updated: "2026-12-09",
    metaDescription:
      "Free online PDF compressor. Reduce PDF file size to 100KB, 200KB, 500KB, 1MB or below 2MB, or pick low/medium/high compression. No signup, files stay private.",
    short: "Reduce PDF file size for email and uploads.",
    intro:
      "Short answer: add your PDF, pick a target size (under 100 KB, 200 KB, 500 KB, 1 MB or 2 MB) or a Low/Medium/High compression level, press Compress PDF, and compare the before/after size before downloading. Use this when email, WhatsApp or an online application form rejects your PDF for being too large.",
    widget: { type: "pdf", action: "compress" },
    popular: true,
    howTo: [
      "Add your PDF.",
      "Choose Low, Medium or High compression, or select a target size.",
      "Press “Compress PDF”.",
      "Check the size reduction and download the compressed file.",
    ],
    sections: [
      {
        heading: "Compress PDF to a specific size",
        paragraphs: [
          "Choose “Target size” and pick under 100 KB, 200 KB, 500 KB, 1 MB or 2 MB – the usual limits on job, exam, university, bank and visa portals. The compressor tries progressively stronger settings and keeps the best-looking result that fits.",
        ],
        list: [
          "Compress PDF to 100 KB or 200 KB: scanned certificates, CNIC/ID copies and forms.",
          "Compress PDF below 500 KB or 1 MB: resumes, assignments and multi-page scans.",
          "Compress PDF below 2 MB: email attachments and large reports.",
        ],
      },
      {
        heading: "How PDF compression works here",
        paragraphs: [
          "First, the tool rebuilds the PDF structure, which removes unused data without changing how pages look. If that is not enough, it re-renders each page as an optimized image. That method can shrink scanned documents and image-heavy PDFs dramatically, but the text in the compressed file is no longer selectable or searchable.",
          "For a document that must keep selectable text, use \u201cLow\u201d compression and check the result. For scans, receipts and photo-based PDFs, \u201cMedium\u201d or a target size works well.",
        ],
      },
      {
        heading: "Compress PDF without losing quality",
        paragraphs: [
          "“Low” compression first tries a lossless optimization that keeps text sharp and selectable. For scanned PDFs, “Medium” keeps documents easy to read while cutting the size substantially. Only very small targets need “High” compression.",
        ],
      },
      {
        heading: "Choosing a compression level",
        list: [
          "Low: keeps text selectable when the structure-only optimization is enough; otherwise renders at high resolution.",
          "Medium: good balance for scanned documents and forms.",
          "High: smallest files; fine for reading on screen, less suitable for printing.",
        ],
      },
      {
        heading: "An alternative to Adobe Acrobat's online compressor",
        paragraphs: [
          "Acrobat's PDF compressor is free to try but asks for an account and limits how often you can use it without a paid plan. This page compresses the same way — down to a target size in KB, not just a vague \"level\" — with no account, no daily cap and no watermark added to the result.",
        ],
      },
    ],
    faqs: [
      { q: "How do I compress a PDF to 200 KB?", a: "Add your PDF, choose “Target size”, select “Under 200 KB” and press “Compress PDF”. Download the result once the final size is shown." },
      { q: "Is this PDF compressor free?", a: "Yes. It is free, has no daily limit and needs no account." },
      { q: "Can I compress a PDF on my phone?", a: "Yes. The PDF compressor works in Chrome and Safari on Android and iPhone – no app is needed." },
      { q: "How much smaller will my PDF be?", a: "Scanned and image-heavy PDFs often shrink by 50–90%. Text-only PDFs are usually already small and may shrink less." },
      { q: "Why did my PDF get bigger?", a: "Some text-only PDFs are already optimized. If the result is larger, the tool tells you and you can keep the original." },
      { q: "Is my file safe?", a: "The file is processed entirely in your browser and is not uploaded." },
    ],
    related: ["compress-pdf-to-100kb", "compress-pdf-to-200kb", "merge-pdf", "split-pdf", "pdf-to-jpg", "compress-image"],
    keywords: ["pdf compressor", "pdf compressor free", "online pdf compressor free", "compress pdf to 200kb", "pdf compressor adobe alternative"],
  },
  ...pdfTargets.map(targetSizePage),
  {
    slug: "merge-pdf",
    category: "pdf",
    name: "Merge PDF",
    h1: "Merge PDF Files",
    title: "Merge PDF Free – No Adobe Acrobat Required",
    updated: "2026-12-09",
    metaDescription:
      "Merge PDF files free, without Adobe Acrobat. Combine any number of PDFs into one, in the order you set, with no quality loss. No signup, no watermark.",
    short: "Combine several PDFs into one file.",
    intro:
      "Short answer: add two or more PDFs, use the arrows to set the order, press Merge PDF, and download one combined file — no Acrobat subscription, no signup, and nothing is uploaded to a server.",
    widget: { type: "pdf", action: "merge" },
    popular: true,
    howTo: [
      "Add two or more PDF files.",
      "Use the up and down arrows to set the order.",
      "Press “Merge PDF” and download the combined file.",
    ],
    sections: [
      {
        heading: "Common reasons to merge PDFs",
        list: [
          "Submit several certificates or documents as one upload.",
          "Combine scanned pages that were saved as separate files.",
          "Join an invoice and its supporting receipts.",
        ],
      },
      {
        heading: "Quality is preserved",
        paragraphs: [
          "Merging copies the original pages exactly. Text stays selectable and images are not recompressed, so the merged file looks identical to the originals.",
        ],
      },
    ],
    faqs: [
      { q: "How many PDFs can I merge?", a: "There is no fixed limit. Very large merges depend on your device’s memory." },
      { q: "Can I merge images and PDFs together?", a: "Convert images with JPG to PDF first, then merge the resulting PDF with your other files." },
      { q: "Will links and bookmarks be kept?", a: "Page content is copied exactly. Document-level bookmarks are not combined." },
    ],
    related: ["rotate-pdf", "organize-pdf", "split-pdf", "jpg-to-pdf", "pdf-compressor", "pdf-tools"],
    keywords: ["merge pdf", "merge pdf documents", "merge pdf for free", "merge pdf with adobe acrobat"],
  },
  {
    slug: "split-pdf",
    category: "pdf",
    name: "Split PDF",
    h1: "Split PDF",
    title: "Split PDF Free – By Page, Range or Every Page",
    updated: "2026-12-09",
    metaDescription:
      "Split a PDF free: every page as its own file, or custom ranges like 1-3, 4-6 into separate PDFs. No page limit, no signup, nothing uploaded to a server.",
    short: "Separate a PDF into single pages or ranges.",
    intro:
      "Short answer: choose \"Every page\" to turn each page into its own PDF, or \"Custom ranges\" and type something like 1-3, 4-6 to split by section — download the parts individually or together as a ZIP. Free, no page cap, and the file never leaves your browser.",
    widget: { type: "pdf", action: "split" },
    popular: false,
    howTo: [
      "Add your PDF.",
      "Choose “Every page” or “Custom ranges” and enter ranges like 1-3, 5, 8-10.",
      "Press “Split PDF” and download the files.",
    ],
    sections: [
      {
        heading: "Split all pages into separate PDFs",
        paragraphs: [
          "Choose “Every page” to turn a 20-page PDF into 20 single-page PDFs in one click, then use “Download All (ZIP)”. Useful when a portal asks for each certificate or document as a separate file.",
        ],
      },
      {
        heading: "Split PDF by page number or custom range",
        paragraphs: [
          "Choose “Custom ranges” and type the page numbers. Each range becomes its own PDF. For example, “1-2, 3-5, 9” creates three files: pages 1–2, pages 3–5, and page 9. Ranges can be split chapter-wise, by section, or however you need.",
          "To keep only some pages in one single file instead, use Extract Pages in the PDF Toolkit.",
        ],
      },
      {
        heading: "Split, then compress or convert",
        paragraphs: [
          "Splitting is also the easiest way to get a large PDF under an upload limit: split it, then compress the part you need with the PDF Compressor. Need images instead? Convert the pages with PDF to JPG.",
        ],
      },
      {
        heading: "A free alternative to iLovePDF's split tool",
        paragraphs: [
          "iLovePDF's split tool works the same way but caps free use and asks for an account past a certain file size or daily count. This page has no such limit — split as many PDFs, as often as you need, without signing up.",
        ],
      },
    ],
    faqs: [
      { q: "How do I split PDF pages for free?", a: "Add your PDF, choose “Every page” or enter custom ranges like 1-3, 5, and press “Split PDF”. Download each file or all of them as a ZIP." },
      { q: "Is there a page or file limit?", a: "There is no page limit and no daily limit. PDFs up to 100 MB can be opened." },
      { q: "Does splitting reduce quality?", a: "No. Pages are copied exactly, with no recompression." },
      { q: "Can I split a scanned PDF?", a: "Yes. Any unencrypted PDF can be split." },
      { q: "Can I split a PDF on my phone?", a: "Yes. The tool works in Chrome and Safari on Android and iPhone." },
    ],
    related: ["delete-pdf-pages", "extract-pdf-pages", "merge-pdf", "pdf-compressor", "pdf-to-jpg", "compress-pdf-to-200kb", "pdf-tools"],
    keywords: ["split pdf", "how to split pdf pages", "split pdf free", "split pdf page by page", "ilovepdf split pdf"],
  },
  {
    slug: "jpg-to-pdf",
    category: "pdf",
    name: "JPG to PDF",
    h1: "JPG to PDF Converter",
    title: "JPG to PDF Converter – Merge Images into One PDF Free",
    updated: "2026-12-09",
    metaDescription:
      "Convert JPG to PDF online free. Combine multiple JPG, PNG or HEIC images into one high-quality PDF in A4 or Letter size. No signup, no watermark.",
    short: "Turn photos and scans into a single PDF.",
    intro:
      "Turn photos of documents, receipts or notes into a single PDF. Add images, arrange them, choose a page size and download.",
    widget: { type: "pdf", action: "images-to-pdf" },
    popular: true,
    howTo: [
      "Add JPG, PNG, WebP or HEIC images.",
      "Arrange them in the right order.",
      "Choose a page size (fit to image, A4 or Letter) and margin.",
      "Press “Create PDF” and download.",
    ],
    sections: [
      {
        heading: "Combine multiple JPGs into one PDF",
        paragraphs: [
          "Select all your photos or scanned pages at once, put them in the right order with the arrows, and create a single PDF. This is the easiest way to send several pictures as one document or upload multi-page scans to a portal.",
        ],
      },
      {
        heading: "Page size options",
        list: [
          "Fit to image: each page has exactly the size of its image.",
          "A4 / Letter: images are scaled to fit standard paper, which is best for printing and official uploads.",
        ],
      },
      {
        heading: "A PDF made from photos can still be too big to upload",
        paragraphs: [
          "Phone photos are large. If the PDF must be under a size limit, compress it afterwards with the PDF Compressor or reduce the photos first with the Image Compressor.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert JPG to PDF in A4 size?", a: "Add your images, keep “A4” selected as the page size, choose a margin and press “Create PDF”. Each image is scaled to fit an A4 page." },
      { q: "Will my images lose quality in the PDF?", a: "No. JPG files are placed into the PDF without recompression, so the PDF keeps the original image quality." },
      { q: "Can I add PNG or HEIC images?", a: "Yes. JPG, PNG, WebP, GIF, BMP, AVIF and HEIC images are accepted." },
      { q: "Is there a limit on the number of images?", a: "No fixed limit. Many large photos may take longer on phones." },
    ],
    related: ["heic-to-pdf", "png-to-pdf", "webp-to-pdf", "merge-pdf", "pdf-compressor", "compress-image", "heic-to-jpg"],
    keywords: ["jpg", "image", "photo", "pdf", "convert", "png", "scan"],
  },
  {
    slug: "pdf-to-jpg",
    category: "pdf",
    name: "PDF to JPG",
    h1: "PDF to JPG Converter",
    title: "Free PDF to JPG Converter – All Pages, No Software",
    updated: "2026-12-09",
    metaDescription:
      "Free PDF to JPG converter in high quality, with no software to download. Turn every PDF page into a JPG (100–220 DPI) on PC, iPhone or Android; save as ZIP.",
    short: "Save every PDF page as a JPG image.",
    intro: "Short answer: add your PDF, pick Standard, High or Very high quality, press Convert to JPG, and every page downloads as an image — one by one or all together as a ZIP. Nothing to install: this PDF to JPG converter runs in your browser, so the file never leaves your device.",
    widget: { type: "pdf", action: "pdf-to-jpg" },
    popular: true,
    howTo: [
      "Add your PDF.",
      "Choose image quality: Standard (screen), High or Very high (print).",
      "Press “Convert to JPG”.",
      "Download single pages or all pages as a ZIP.",
    ],
    sections: [
      {
        heading: "Choosing the right resolution",
        paragraphs: [
          "Standard renders pages at about 100 DPI, which is enough for viewing on a phone or sharing in chat. High (150 DPI) suits presentations. Very high (200+ DPI) is best when you need to zoom in or print.",
        ],
      },
      {
        heading: "PDF to JPG converter without downloading software",
        paragraphs: [
          "Many people search for a PDF to JPG converter download for PC. You do not need one: this page works in Chrome, Edge, Firefox and Safari on Windows, Mac, Android and iPhone. The pages are rendered by your own browser, so it also works for private documents such as ID cards, certificates and bank statements without uploading them anywhere.",
        ],
      },
      {
        heading: "PDF to JPG below 100 KB or 200 KB for online forms",
        paragraphs: [
          "Job, exam and government forms often ask for a JPG under a size limit. A typical A4 page converted at Standard (100 DPI) is usually around 100–300 KB, depending on how much colour and detail it has. If the JPG is still too large, open it in Compress Image to 100 KB or Compress Image to 200 KB to bring it under the exact limit.",
        ],
      },
      {
        heading: "A free stand-in for Adobe Acrobat's PDF to JPG converter",
        paragraphs: [
          "Adobe Acrobat and iLovePDF both convert PDF to JPG, but either ask for an account or throttle you after a few free conversions. This page has no such limit — convert as many PDFs as you need, at whatever resolution you choose, without signing up.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert a PDF to high-quality JPG?", a: "Choose “Very high (220 DPI)” before converting. Higher DPI gives sharper images for printing or zooming, at the cost of larger files." },
      { q: "Can I convert PDF to JPG on my phone?", a: "Yes. Open this page on Android or iPhone, choose the PDF from your files and download the JPG images." },
      { q: "Can I convert only one page?", a: "All pages are converted, and you can download only the pages you need." },
      { q: "Should I use JPG or PNG?", a: "JPG gives smaller files for scanned and photo pages. Use PDF to PNG for crisp text and diagrams." },
      { q: "Do I need to download a PDF to JPG converter for PC?", a: "No. This converter runs in your web browser on Windows and Mac, so there is no software to install. Only the finished JPG images are downloaded." },
      { q: "How do I convert a PDF to JPG below 100 KB?", a: "Convert with “Standard (100 DPI)”, then check the file size. If it is above 100 KB, use Compress Image to 100 KB on that JPG." },
      { q: "Is it safe to convert an Aadhaar card or ID PDF to JPG here?", a: "The PDF is opened and converted on your own device and is not uploaded to a server. If the PDF is password protected, remove the password first using the app that created it." },
    ],
    related: ["pdf-to-png", "jpg-to-pdf", "pdf-compressor", "compress-image-to-100kb", "split-pdf", "pdf-tools", "compress-jpg"],
    keywords: ["pdf to jpg", "pdf to jpg how to", "pdf to jpg editor", "free online pdf to jpg converter", "ilove pdf pdf to jpg"],
  },
];
