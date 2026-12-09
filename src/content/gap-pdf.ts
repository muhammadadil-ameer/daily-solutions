import type { Tool } from "@/lib/types";

/** PDF landing pages for queries the big PDF sites rank for, backed by existing toolkit features. */
export const gapPdfTools: Tool[] = [
  {
    slug: "rotate-pdf",
    category: "pdf",
    name: "Rotate PDF",
    h1: "Rotate PDF Pages",
    title: "Rotate PDF Pages Free – 90° or 180°, Saved Permanently",
    updated: "2026-12-09",
    metaDescription:
      "Rotate PDF pages online free: turn all pages or only selected pages by 90° or 180° and save the PDF permanently. No signup, no upload, works on any device.",
    short: "Turn PDF pages 90° or 180° and save.",
    intro:
      "Short answer: add your PDF, pick 90° left, 90° right or 180°, choose all pages or just the ones you type (like 2, 5-7), press Rotate PDF, and the new orientation is saved into the file itself — not just how your viewer displays it. Scanned a document sideways or upside down? This is the fix, and nothing is uploaded to a server.",
    widget: { type: "pdf", action: "rotate" },
    howTo: [
      "Add your PDF.",
      "Choose the rotation: 90° right, 180° or 90° left.",
      "Rotate all pages, or choose “Selected pages” and type page numbers such as 2, 5-7.",
      "Press “Rotate PDF” and download.",
    ],
    sections: [
      {
        heading: "Rotate all pages or just one page",
        paragraphs: [
          "Most scanned PDFs have only a few sideways pages. Choose “Selected pages” and enter their numbers to rotate just those pages one by one, or rotate every page at once when the whole document was scanned the wrong way.",
        ],
      },
      {
        heading: "Rotate a PDF and save it permanently",
        paragraphs: [
          "Rotating in a PDF viewer usually changes only the view. This tool writes the new orientation into the file, so the pages stay rotated when you email, upload or print the PDF. Text, links and image quality are not changed.",
        ],
      },
      {
        heading: "Rotate, then merge or compress",
        paragraphs: [
          "After rotating, you can combine the file with others using Merge PDF, or make it smaller for an upload form with the PDF Compressor.",
        ],
      },
    ],
    faqs: [
      { q: "How do I rotate a PDF and save it?", a: "Add the PDF, pick the angle, press “Rotate PDF” and download. The rotation is stored in the new file permanently." },
      { q: "Can I rotate only one page of a PDF?", a: "Yes. Choose “Selected pages” and type the page number, for example 3, or several pages like 2, 5-7." },
      { q: "Does rotating reduce PDF quality?", a: "No. Only the page orientation changes; text and images are not recompressed." },
      { q: "Can I rotate a PDF on Android or iPhone?", a: "Yes. The tool works in your phone’s browser with no app." },
    ],
    related: ["organize-pdf", "merge-pdf", "pdf-compressor", "split-pdf", "pdf-tools"],
    keywords: ["rotate pdf", "rotate pdf pages", "rotate pdf and save", "rotate pdf online free", "how to rotate pdf permanently"],
  },
  {
    slug: "delete-pdf-pages",
    category: "pdf",
    name: "Delete PDF Pages",
    h1: "Delete Pages from PDF",
    title: "How to Delete PDF Pages Free – By Page Number",
    updated: "2026-12-09",
    metaDescription:
      "Delete pages from a PDF online free. Remove blank, duplicate or unwanted pages by page number and download the cleaned PDF. No signup, no upload, no watermark.",
    short: "Remove unwanted pages from a PDF.",
    intro:
      "Short answer: add your PDF, type the page numbers to remove (for example 2, 5-7), press Delete Pages, and a new PDF downloads with everything else kept in its original order and quality. Use this for blank pages a scanner added, duplicate pages, or anything you don't want in the file before sharing it.",
    widget: { type: "pdf", action: "delete" },
    howTo: [
      "Add your PDF – the page count is shown.",
      "Type the pages to remove, for example 2, 5-7.",
      "Press “Delete Pages” and download the new PDF.",
    ],
    sections: [
      {
        heading: "Remove pages from a PDF by page number",
        paragraphs: [
          "Enter single pages and ranges separated by commas: “1, 4-6, 10” removes pages 1, 4, 5, 6 and 10. All other pages are kept in their original order. At least one page must remain.",
        ],
      },
      {
        heading: "Why delete pages before uploading",
        list: [
          "Remove blank pages that a scanner added.",
          "Drop instruction pages before submitting a filled form.",
          "Keep private pages out of a document you share.",
          "Make a PDF smaller so it fits an upload limit.",
        ],
      },
    ],
    faqs: [
      { q: "How do I delete pages from a PDF for free?", a: "Add the PDF, type the page numbers to remove, press “Delete Pages” and download. No account is needed." },
      { q: "Will the other pages lose quality?", a: "No. The remaining pages are copied exactly, without recompression." },
      { q: "Can I delete pages from a PDF on iPhone or Mac?", a: "Yes. Open this page in Safari or Chrome; nothing needs to be installed." },
      { q: "Can I keep only a few pages instead?", a: "Yes – use Extract PDF Pages to save just the pages you choose into a new file." },
    ],
    related: ["extract-pdf-pages", "organize-pdf", "split-pdf", "pdf-compressor", "merge-pdf"],
    keywords: ["delete pdf pages", "how to delete pdf pages", "how delete pdf pages", "delete pages from pdf free", "remove pdf pages"],
  },
  {
    slug: "extract-pdf-pages",
    category: "pdf",
    name: "Extract PDF Pages",
    h1: "Extract Pages from PDF",
    title: "Extract Pages from PDF Free – No Adobe Acrobat Needed",
    updated: "2026-12-09",
    metaDescription:
      "Extract pages from a PDF document free, without Adobe Acrobat. Type page numbers or a range, download a new PDF in seconds. Runs in your browser only.",
    short: "Save selected PDF pages as a new file.",
    intro:
      "Short answer: type the page numbers you want (for example 1, 3-5), press Extract Pages, and a new PDF downloads with only those pages, in the order you listed. Nothing is uploaded — the file is read and rebuilt on your own device.",
    widget: { type: "pdf", action: "extract" },
    howTo: [
      "Add your PDF.",
      "Type the pages to keep, for example 1, 3-5.",
      "Press “Extract Pages” and download the new PDF.",
    ],
    sections: [
      {
        heading: "Extract pages from a PDF document without Adobe Acrobat",
        paragraphs: [
          "Acrobat's page-extraction tool sits behind a paid plan and a desktop install. This page does the same job for free, in a browser tab: the pages you list are pulled out and saved together into one new PDF, in the order you typed them — not necessarily their original order.",
        ],
      },
      {
        heading: "Extract PDF pages as images",
        paragraphs: [
          "Need the pulled pages as pictures rather than a PDF? Extract them here first, then run the small result through PDF to JPG or PDF to PNG to get one image per page.",
        ],
      },
      {
        heading: "One file to extract, a different tool for each page as its own file",
        paragraphs: [
          "Extract Pages always merges your selection into a single new PDF. If you instead want every page saved as its own separate file — say, splitting a scanned book into individual pages — use Split PDF with its “Every page” option instead.",
        ],
      },
    ],
    faqs: [
      { q: "How do I extract pages from a PDF document for free?", a: "Add the PDF here, type the page numbers or ranges you want (like 2, 4-6), press “Extract Pages”, and download the new file — no account, no Acrobat license." },
      { q: "Can I extract pages as separate files instead of one PDF?", a: "Yes, but use Split PDF for that and choose “Every page” or your own ranges — each becomes its own downloadable file." },
      { q: "Does extracting lower the quality of the pages?", a: "No. Pages are copied byte-for-byte, so text stays selectable and images keep their original resolution." },
      { q: "Can I pull pages out of order, like page 5 before page 2?", a: "Yes — list them in the order you want, e.g. 5, 2, 8, and the new PDF follows that sequence rather than the original one." },
    ],
    related: ["split-pdf", "delete-pdf-pages", "pdf-to-jpg", "pdf-to-png", "merge-pdf"],
    keywords: ["extract pages from pdf", "extract pages from pdf document", "how extract pages from pdf", "extract pages from pdf free", "adobe acrobat extract pages from pdf"],
  },
  {
    slug: "organize-pdf",
    category: "pdf",
    name: "Organize PDF",
    h1: "Organize PDF – Reorder PDF Pages",
    title: "Organize PDF Pages Free – Drag, Reorder, Remove",
    updated: "2026-12-09",
    metaDescription:
      "Organize PDF pages free: view every page as a thumbnail, move pages into the right order, drop any you don't need, then save. Nothing leaves your device.",
    short: "Rearrange PDF pages with thumbnails.",
    intro:
      "Short answer: open your PDF here, every page shows up as a numbered thumbnail, and the up/down arrows under each one move it into place — press Save New Order when the sequence looks right. No install, no account, no file leaves your browser.",
    widget: { type: "pdf", action: "reorder" },
    howTo: [
      "Add your PDF – page thumbnails appear.",
      "Use the arrows to move pages, or the bin icon to remove a page.",
      "Press “Save New Order” and download.",
    ],
    sections: [
      {
        heading: "Spot and fix a scanned PDF with pages out of order",
        paragraphs: [
          "A double-sided document run through a sheet-fed scanner is the classic case: page 2 lands after page 4, or an upside-down sheet gets mixed into the stack. The thumbnail grid shows every page at a glance with its original page number underneath, so a misplaced page is obvious before you move anything.",
        ],
      },
      {
        heading: "Free PDF page organizer with no page or file-size catch",
        paragraphs: [
          "There's no cap on how many times you can reorder a file here and no watermark added to the result — unlike some “free” organizers that gate large PDFs or multi-use behind a paid tier. Every rearrangement happens in this browser tab.",
        ],
      },
      {
        heading: "After organizing: rotate sideways pages or merge in more",
        paragraphs: [
          "If some pages still read sideways after reordering, run the saved file through Rotate PDF next. To fold pages from a second document into the sequence, combine both files with Merge PDF first, then come back here to put every page in order.",
        ],
      },
    ],
    faqs: [
      { q: "How do I organize pdf pages for free?", a: "Add the PDF here, use the up and down arrows under each thumbnail to move pages into place, then press “Save New Order” — no signup required." },
      { q: "Can I remove pages while organizing?", a: "Yes. The bin icon under any thumbnail removes that page before you save the reordered file." },
      { q: "Does reordering reduce page quality?", a: "No. Every page is copied exactly as-is; only its position in the file changes." },
      { q: "My scanned PDF has pages in the wrong order — can this fix that?", a: "Yes, that's the most common use: the thumbnails make an out-of-sequence or upside-down scanned page easy to spot and drag into the correct spot." },
    ],
    related: ["rotate-pdf", "delete-pdf-pages", "merge-pdf", "split-pdf", "pdf-tools"],
    keywords: ["organize pdf pages", "organize pdf pages free", "how to organize pdf pages", "rearrange pdf pages", "reorder pdf pages free"],
  },
  {
    slug: "pdf-to-png",
    category: "pdf",
    name: "PDF to PNG",
    h1: "PDF to PNG Converter",
    title: "PDF to PNG Converter Free – Sharp Pages, No Signup",
    updated: "2026-12-09",
    metaDescription:
      "Convert PDF to PNG online free in high quality. Save every PDF page as a sharp PNG image at up to 220 DPI and download all pages as a ZIP. No signup.",
    short: "Save every PDF page as a sharp PNG.",
    intro:
      "Short answer: add your PDF, pick a quality (Standard, High or Very high/220 DPI), press Convert to PNG, and every page downloads as a lossless image — individually or all together as a ZIP. Choose PNG over JPG whenever the page has small text, diagrams or charts, since PNG stays sharp where JPG can blur fine lines.",
    widget: { type: "pdf", action: "pdf-to-png" },
    howTo: [
      "Add your PDF.",
      "Choose the quality: Standard (100 DPI), High (150 DPI) or Very high (220 DPI).",
      "Press “Convert to PNG”.",
      "Download the pages you need or “Download All (ZIP)”.",
    ],
    sections: [
      {
        heading: "PDF to PNG or PDF to JPG?",
        paragraphs: [
          "PNG is lossless, so text and lines stay crisp – the best choice for slides, charts, forms and anything you will edit or print. JPG makes smaller files for photos and scans. If size matters more than sharpness, use PDF to JPG instead.",
        ],
      },
      {
        heading: "High-quality PDF to PNG for zooming and printing",
        paragraphs: [
          "“Very high (220 DPI)” renders each A4 page at roughly 1820 × 2570 pixels, which is enough for zooming and printing. Pages are rendered on a white background.",
        ],
      },
      {
        heading: "A browser-based alternative to Adobe Acrobat's export",
        paragraphs: [
          "Acrobat can export PDF pages as images too, but only from inside the full desktop app or a paid online plan. This page does the same page-to-image rendering free, with no install and no page limit — every page in the file converts in one pass.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert PDF to PNG for free?", a: "Add your PDF, choose a quality, press “Convert to PNG” and download the images. No signup is needed." },
      { q: "Will the PNG have a transparent background?", a: "No. Pages are rendered on white, the same way they look in a PDF reader." },
      { q: "Can I convert all pages at once?", a: "Yes. Every page is converted and you can download them together as a ZIP." },
    ],
    related: ["pdf-to-jpg", "png-to-pdf", "extract-pdf-pages", "compress-png", "pdf-tools"],
    keywords: ["pdf to png", "pdf to png converter", "adobe acrobat pdf to png", "how to change pdf to png", "convert pdf to png free"],
  },
  {
    slug: "png-to-pdf",
    category: "pdf",
    name: "PNG to PDF",
    h1: "PNG to PDF Converter",
    title: "Change PNG to PDF Free – Merge Images into One File",
    updated: "2026-12-09",
    metaDescription:
      "Convert PNG to PDF online free. Merge one or many PNG images into a single PDF in A4, Letter or original size, in high quality. No signup, no watermark.",
    short: "Turn PNG images into one PDF.",
    intro:
      "Short answer: add your PNG images (or a whole folder of screenshots), arrange them in order with the arrows, pick A4, Letter or fit-to-image, press Create PDF, and one PDF downloads with every image embedded losslessly. This is the fix when a form wants a single PDF but all you have is several separate screenshots or scans.",
    widget: { type: "pdf", action: "images-to-pdf" },
    howTo: [
      "Add your PNG images (JPG, WebP and HEIC also work).",
      "Arrange them with the arrows.",
      "Choose page size and margin.",
      "Press “Create PDF” and download.",
    ],
    sections: [
      {
        heading: "Merge multiple PNG files into one PDF",
        paragraphs: [
          "Select all your PNG files at once – for example screenshots of a long chat or several scanned pages – and they become pages of one PDF in the order you choose.",
        ],
      },
      {
        heading: "PNG to PDF in A4 size for printing or official uploads",
        paragraphs: [
          "Choose A4 (or Letter) to place each image on a standard page, which is best for printing and official uploads. “Fit to image” makes each page exactly the size of the picture. PNG images are embedded without loss.",
        ],
      },
      {
        heading: "A free alternative to Adobe Acrobat's image-to-PDF tool",
        paragraphs: [
          "Acrobat can turn images into a PDF too, but it's a paid feature behind a subscription. This page does the same conversion — including the page-size and ordering options — for free, with no account and no limit on how many images you combine.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert PNG to PDF for free?", a: "Add your PNG images, choose a page size and press “Create PDF”. Download the PDF – no signup needed." },
      { q: "Will my PNG lose quality in the PDF?", a: "No. PNG images are embedded losslessly." },
      { q: "Can I combine PNG and JPG in one PDF?", a: "Yes. Add both kinds of images; they become pages in the order you set." },
    ],
    related: ["jpg-to-pdf", "webp-to-pdf", "heic-to-pdf", "merge-pdf", "pdf-compressor"],
    keywords: ["png to pdf", "change a png to pdf", "transfer png to pdf", "png to pdf converter", "how to make png to pdf"],
  },
  {
    slug: "heic-to-pdf",
    category: "pdf",
    name: "HEIC to PDF",
    h1: "HEIC to PDF Converter",
    title: "HEIC to PDF Converter Free – iPhone Photos, No App",
    updated: "2026-12-09",
    metaDescription:
      "Convert HEIC to PDF online free. Turn iPhone HEIC photos of documents and receipts into one PDF in A4 size. Works on Windows, Android and iPhone, no app.",
    short: "Turn iPhone HEIC photos into one PDF.",
    intro:
      "Short answer: add your .heic photos above, arrange them in order, choose A4 or Letter, press Create PDF, and one file downloads with each photo as a page — no need to convert to JPG first. This is the fix for iPhone photos of documents or receipts that a portal needs as a single PDF.",
    widget: { type: "pdf", action: "images-to-pdf" },
    howTo: [
      "Add your .heic or .heif photos.",
      "Put them in the right order.",
      "Choose page size and margin, then press “Create PDF”.",
      "Download the PDF.",
    ],
    sections: [
      {
        heading: "Why convert HEIC directly to PDF",
        paragraphs: [
          "Upload portals and email recipients often can’t open HEIC. A PDF opens everywhere and keeps several pages together in one file, which is exactly what most forms ask for.",
        ],
      },
      {
        heading: "iPhone photos make a heavy PDF — shrink it after combining",
        paragraphs: [
          "iPhone photos are large, so a PDF made from several HEIC photos can easily reach tens of megabytes. If your PDF must be under a limit such as 200 KB or 1 MB, compress it afterwards with the PDF Compressor rather than trying to shrink the photos beforehand.",
        ],
      },
      {
        heading: "A browser-based stand-in for CloudConvert or Smallpdf",
        paragraphs: [
          "Upload-based converters like CloudConvert or Smallpdf do the same HEIC-to-PDF job but send your photos to a server first, often with a daily conversion cap on the free tier. This page decodes and assembles the PDF locally in your browser tab, so there's no queue, no cap and no copy of your photos sitting on someone else's server.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert HEIC to PDF on Windows?", a: "Open this page in Chrome or Edge, add the HEIC photos, press “Create PDF” and download. No software is needed." },
      { q: "Can I put several HEIC photos in one PDF?", a: "Yes. Each photo becomes one page, in the order you choose." },
      { q: "Are my photos uploaded?", a: "No. Conversion happens in your browser on your own device." },
    ],
    related: ["heic-to-jpg", "jpg-to-pdf", "webp-to-pdf", "pdf-compressor", "compress-pdf-to-200kb"],
    keywords: ["heic to pdf", "converter heic to pdf", "heic to pdf convert", "heic to pdf converter free", "convert heic photos to pdf"],
  },
  {
    slug: "webp-to-pdf",
    category: "pdf",
    name: "WebP to PDF",
    h1: "WebP to PDF Converter",
    title: "WebP to PDF Converter Free – Merge Into One File",
    updated: "2026-12-09",
    metaDescription:
      "Convert WebP to PDF online free. Combine multiple WebP images into one PDF in A4 or Letter size, in the order you choose. No signup, no upload, no watermark.",
    short: "Combine WebP images into one PDF.",
    intro:
      "Short answer: add your .webp files, arrange them in order, choose A4, Letter or fit-to-image, press Create PDF, and one PDF downloads with each WebP as a page — useful when you've saved images from the web as WebP and a form or email needs a single PDF instead.",
    widget: { type: "pdf", action: "images-to-pdf" },
    howTo: [
      "Add your .webp images (JPG, PNG and HEIC can be mixed in).",
      "Arrange them in the right order.",
      "Choose page size and margin, then press “Create PDF”.",
      "Download the PDF.",
    ],
    sections: [
      {
        heading: "Multiple WebP files to one PDF",
        paragraphs: [
          "Each image becomes one page, so you can merge screenshots, product pictures or scanned notes saved as WebP into a single document for printing, emailing or uploading to a form.",
        ],
      },
      {
        heading: "Page size and quality",
        paragraphs: [
          "A4 and Letter place each image centered on a standard page, rotated to landscape when the image is wide. “Fit” makes each page exactly the size of the image. WebP images are embedded as high-quality JPG inside the PDF, because PDF files can’t store WebP directly; transparent areas become white.",
        ],
      },
      {
        heading: "Make the PDF smaller",
        paragraphs: [
          "If a form needs the PDF under a size such as 200 KB or 1 MB, run it through the PDF Compressor afterwards.",
        ],
      },
    ],
    faqs: [
      { q: "Can I convert animated WebP to PDF?", a: "Only the first frame is used, because a PDF page is a still image." },
      { q: "Is there a watermark?", a: "No. The PDF contains only your images." },
      { q: "Are my images uploaded?", a: "No. The PDF is created in your browser on your own device." },
    ],
    related: ["jpg-to-pdf", "png-to-pdf", "heic-to-pdf", "webp-to-jpg", "pdf-compressor"],
    keywords: ["webp to pdf", "convert webp to pdf", "webp to pdf converter", "merge webp images to pdf", "webp to pdf free"],
  },
];
