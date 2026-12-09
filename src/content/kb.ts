import type { Tool } from "@/lib/types";

/** Landing pages for "compress image to N KB", the most searched image-size queries. */
interface KbPage {
  kb: number;
  width: number;
  metaDescription: string;
  uses: string[];
  intro: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
  faqs: { q: string; a: string }[];
}

/**
 * One page per KB target. These are not the same page with a number changed: at 20KB the realistic
 * subject is a signature, at 50KB a passport photo whose pixel dimensions matter more than its size,
 * at 100KB a document scan where legible text is the constraint, and at 200KB a full photograph where
 * the interesting question is the file format. Each page is written about its own case.
 */
const pages: KbPage[] = [
  {
    kb: 20,
    width: 400,
    metaDescription: "Compress an image to 20KB free. Realistic for signatures, tight for photos \u2013 and this page explains why, plus how to get a clean scan that fits.",
    uses: [
      "Scanned signatures for government job, exam and admission forms",
      "Small passport-size photos for exam portals that allow only 10\u201320 KB",
      "Thumbnail images for older systems with strict upload limits",
    ],
    intro:
      "20 KB is below what a photograph can hold at any ordinary size, which is why this limit nearly always appears next to the word \u201csignature\u201d. The maximum is already set to 20 KB with a suitable width preselected \u2014 add your image, press \u201cApply\u201d and download a JPG that fits.",
    sections: [
      {
        heading: "Why signatures fit 20 KB and faces struggle",
        paragraphs: [
          "JPEG stores flat, even areas almost for free and spends its bytes on detail and texture. A signature is black ink on white paper \u2014 almost the entire image is one flat colour, so it compresses to a few kilobytes while staying crisp.",
          "A face photograph is the opposite: skin, hair and background are all fine detail, and there is no flat area to save on. To reach 20 KB a photo has to lose pixels, not just quality, which is why the width matters more than the quality slider here.",
        ],
      },
      {
        heading: "Smaller and sharp beats large and blocky",
        paragraphs: [
          "The instinct at a tight limit is to keep the image large and crush the quality. That produces the blocky, smeared look you have seen on badly compressed uploads. The better trade is to reduce the width first: 300\u2013400 pixels for a photo, 200\u2013300 for a signature, and then let the quality stay high.",
          "An image that is small but clean reads better on a form reviewer\u2019s screen than one that is nominally larger and full of compression artefacts.",
        ],
      },
      {
        heading: "Getting a clean signature scan",
        paragraphs: [
          "Sign in black ink on plain white paper, photograph or scan it in even light with no shadow across the page, then crop tightly to the ink with very little white around it. Cropping is the single biggest win: empty paper still costs bytes.",
          "If the scan picked up a grey cast from the paper or the lighting, the file will be much larger than it needs to be, because the background is no longer one flat colour. A brighter, flatter scan compresses far better.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my photo look blurry at 20 KB?", a: "20 KB is a tight limit, so the image needs fewer pixels as well as stronger compression. Reduce the width to around 300\u2013400 px rather than pushing the quality down further; smaller but sharper usually looks better than large and blocky." },
      { q: "How do I compress an image to 20 KB?", a: "Add your image above, keep \u201cMax file size\u201d at 20 and press \u201cApply\u201d. Download the JPG once the size shows 20 KB or less." },
      { q: "My signature scan is 2 MB. Is that normal?", a: "Yes, and it will shrink dramatically. A phone photo of a signature is mostly wasted pixels of white paper. Crop tightly to the ink first and the file drops before any compression runs." },
      { q: "Can I do this on my phone?", a: "Yes. The page works in Chrome and Safari on Android and iPhone; pick the photo from your gallery and download the result." },
      { q: "Is it free?", a: "Yes. No signup, no watermark and no limit on how many images you compress." },
    ],
  },
  {
    kb: 50,
    width: 600,
    metaDescription: "Compress a photo to 50KB free for passport-size uploads. Why forms reject on pixel dimensions more often than file size, and what to set instead.",
    uses: [
      "Passport-size photos for job, CNIC, admission and exam applications",
      "Profile pictures for official portals",
      "Signatures and stamps where the limit is 50 KB",
    ],
    intro:
      "50 KB is the usual allowance for a passport-size photo on an application form. The limit is already set and a suitable width preselected \u2014 add your photo, press \u201cApply\u201d and download a JPG under 50 KB. Free, and the photo never leaves your device.",
    sections: [
      {
        heading: "Pixel dimensions matter more than the KB",
        paragraphs: [
          "This is the part people get wrong on passport photo uploads. Most forms that specify 50 KB also specify exact dimensions, and the automated check rejects on dimensions far more often than on file size. A 50 KB photo at the wrong pixel size still fails.",
          "Set the dimensions first, then compress. The common specification is 413 \u00d7 531 pixels, which is 35 \u00d7 45 mm at 300 DPI, but read your own form \u2014 some ask for 200 \u00d7 230, some for 600 \u00d7 600.",
        ],
      },
      {
        heading: "Crop before you compress, not after",
        paragraphs: [
          "A passport photo specification is about what is in the frame as much as its size: the head occupying most of the height, a plain light background, the face centred and looking straight ahead. Crop to that first with the Image Resizer, then bring the cropped result here.",
          "Cropping first also helps the file size. Removing background means fewer pixels to encode, so the photo reaches 50 KB at a higher quality than if you compressed the full frame and cropped afterwards.",
        ],
      },
      {
        heading: "A plain background is doing you a favour",
        paragraphs: [
          "Passport rules ask for a plain light background for identification reasons, but it also happens to compress extremely well. A photo taken against a white wall will be noticeably sharper at 50 KB than the same photo taken against a bookshelf.",
          "If your photo has a busy background and the form allows it, retake it against a plain wall rather than fighting the quality slider.",
        ],
      },
    ],
    faqs: [
      { q: "What size in pixels should a 50 KB passport photo be?", a: "Most portals accept around 413\u00d7531 pixels (35\u00d745 mm at 300 DPI) or similar. Check your form\u2019s instructions, set those dimensions in the Image Resizer, then compress to 50 KB here." },
      { q: "My photo is the right file size but the form still rejects it.", a: "Check the pixel dimensions and the aspect ratio. Automated photo checks reject on dimensions, head position and background far more often than on file size." },
      { q: "Should I crop first or compress first?", a: "Crop first, always. Cropping removes pixels, so the cropped photo reaches 50 KB at a visibly higher quality than a full frame compressed and then cropped." },
      { q: "How do I compress an image to 50 KB?", a: "Add your photo above, keep \u201cMax file size\u201d at 50 and press \u201cApply\u201d. The result size is shown before you download." },
      { q: "Is my photo uploaded anywhere?", a: "No. Everything runs in your browser and the photo stays on your device." },
    ],
  },
  {
    kb: 100,
    width: 1000,
    metaDescription: "Compress a document scan to 100KB free and keep the text readable. Why width matters more than quality for text, and what to crop before you start.",
    uses: [
      "CNIC/ID card, domicile and certificate scans for online applications",
      "Profile photos and product images on marketplaces",
      "Images for email signatures and lightweight web pages",
    ],
    intro:
      "100 KB is usually about a document: an ID card, a certificate or a mark sheet that has to stay readable after compression. The limit is set and the width preselected to keep small print legible \u2014 add your scan, press \u201cApply\u201d and download.",
    sections: [
      {
        heading: "Text and photographs behave differently",
        paragraphs: [
          "For a photograph, dropping the width is the cheap way to hit a size limit, because nobody notices slightly fewer pixels in a face. For a document it is the opposite: text has a threshold below which it simply stops being readable, and no amount of quality can bring it back.",
          "So for a scan, keep the width around 1000\u20131200 pixels and let the quality take the hit instead. JPEG artefacts around letters are ugly but still legible; letters rendered across too few pixels are not.",
        ],
      },
      {
        heading: "Crop the margins first",
        paragraphs: [
          "An ID card photographed on a desk is mostly desk. A certificate scanned on A4 is mostly white border. Both cost bytes that could have gone to the part someone actually needs to read.",
          "Crop to the document edges before compressing, and the same 100 KB buys you a substantially sharper result. This single step often makes the difference between a readable scan and a rejected one.",
        ],
      },
      {
        heading: "Light and background do the rest",
        paragraphs: [
          "A document shot in uneven light picks up a grey gradient across the page, and a gradient is detail as far as the compressor is concerned \u2014 it spends bytes reproducing a shadow nobody wants. Even, bright light over a flat page gives a near-white background that costs almost nothing to store.",
          "If your phone has a document scan mode, use it. It flattens the perspective and evens out the page before you ever get to compression.",
        ],
      },
    ],
    faqs: [
      { q: "Can I compress a document scan to 100 KB and keep it readable?", a: "Usually yes. Keep the width around 1000\u20131200 px so small text stays readable, and crop the margins first. If it still doesn\u2019t fit, crop tighter or save as WebP if the portal accepts it." },
      { q: "Why does reducing the width ruin my document but not my photo?", a: "Text has a minimum number of pixels per letter below which it stops being legible, and quality cannot recover it. Photographs degrade gracefully; text does not." },
      { q: "How do I compress an image to 100 KB?", a: "Add your image above, keep \u201cMax file size\u201d at 100 and press \u201cApply\u201d. Download the JPG once the size shows 100 KB or less." },
      { q: "My ID card scan is still too big after cropping.", a: "Try converting to grayscale if the card has no colour element that matters, or scan at a lower DPI. Both reduce the data before compression rather than after." },
      { q: "Is it free?", a: "Yes, with no signup, no watermark and no limit on the number of images." },
    ],
  },
  {
    kb: 200,
    width: 1600,
    metaDescription: "Compress a photo to 200KB free \u2013 roomy enough for a sharp 1600px image. When to pick WebP over JPG, and when 200KB is not enough. No signup.",
    uses: [
      "Visa, scholarship and university application uploads",
      "Photos for email and WhatsApp that still look sharp on large screens",
      "Blog and website images that must load fast",
    ],
    intro:
      "200 KB is a comfortable limit: enough for a sharp photograph around 1600 pixels wide without any visible compromise. The maximum is already set \u2014 add your photo, press \u201cApply\u201d and download a JPG that fits.",
    sections: [
      {
        heading: "At 200 KB the format is the interesting choice",
        paragraphs: [
          "Below 100 KB you are fighting for every byte and JPG is the safe answer because every upload form accepts it. At 200 KB there is enough room that the format starts to matter: WebP carries noticeably more detail than JPG at the same size, often around 25\u201335% more for photographs.",
          "If the destination is a website, a blog or anywhere you control, choose WebP. If it is a government or job portal, stay with JPG \u2014 many of them still reject anything else.",
        ],
      },
      {
        heading: "200 KB for website images",
        paragraphs: [
          "This is a sensible ceiling for images on a page. A hero image at 1600 pixels wide and 200 KB loads quickly on mobile data and still looks sharp on a laptop screen, which is roughly the balance most sites want.",
          "If a page has several such images, the total is what matters rather than any one file. Three 200 KB images is 600 KB before a single line of your own code has loaded.",
        ],
      },
      {
        heading: "Where 200 KB is not enough",
        paragraphs: [
          "Printing is the exception. A photo that looks perfect on screen at 200 KB does not hold up at full-page print size, because print needs far more pixels per inch than a display does. For anything that will be printed larger than a postcard, keep the original resolution and accept a bigger file.",
          "The same applies to photos you intend to crop into later. Compression discards detail permanently, so crop first and compress once, rather than the other way around.",
        ],
      },
    ],
    faqs: [
      { q: "Is 200 KB good enough for printing?", a: "For small prints, yes. For full-page prints you need more pixels and a larger file; use 500 KB or more and keep the original resolution." },
      { q: "Should I use JPG or WebP at 200 KB?", a: "WebP if you control the destination \u2014 it carries roughly 25\u201335% more detail than JPG at the same size. JPG for government and job portals, many of which still reject other formats." },
      { q: "How do I compress an image to 200 KB?", a: "Add your image above, keep \u201cMax file size\u201d at 200 and press \u201cApply\u201d. The final size is shown before you download." },
      { q: "Will a 200 KB photo look compressed?", a: "At around 1600 pixels wide, generally not on a screen. 200 KB is roomy enough that most photographs come through without visible artefacts." },
      { q: "Does my photo get uploaded?", a: "No. It is processed in your browser and never sent to a server." },
    ],
  },
];

function kbTool({ kb, width, uses, intro, sections, faqs, metaDescription }: KbPage): Tool {
  const label = `${kb}KB`;
  return {
    slug: `compress-image-to-${kb}kb`,
    category: "image",
    name: `Compress Image to ${kb}KB`,
    h1: `Compress Image to ${kb}KB`,
    title: `Compress Image to ${label} Online Free \u2013 JPG, PNG, Photo`,
    updated: "2026-12-09",
    metaDescription,
    short: `Reduce a photo or signature to under ${kb} KB.`,
    intro,
    widget: { type: "image-resize", focus: "compress", format: "jpg", maxKB: kb, width },
    howTo: [
      "Add your photo or signature (JPG, PNG, WebP or iPhone HEIC).",
      `\u201cMax file size\u201d is already set to ${kb} KB. Adjust the width if your form asks for exact pixels.`,
      "Press \u201cApply\u201d \u2013 the tool finds the highest quality that stays under the limit.",
      `Check that the result is below ${kb} KB and download the JPG.`,
    ],
    sections: [{ heading: `When you need an image under ${kb} KB`, list: uses }, ...sections],
    faqs,
    related: ["compress-image", "reduce-image-size", "image-resizer", ...pages.filter((p) => p.kb !== kb).map((p) => `compress-image-to-${p.kb}kb`)],
    keywords: [
      `compress image to ${kb}kb`,
      `compress image to ${kb} kb`,
      `how to compress image to ${kb}kb`,
      `compress image to ${kb}kb online`,
      `compress image to ${kb}kb without losing quality`,
    ],
  };
}

export const kbTools: Tool[] = pages.map(kbTool);
