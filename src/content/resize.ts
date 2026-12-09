import type { Tool } from "@/lib/types";

function inches(px: number, dpi: number) {
  return Number((px / dpi).toFixed(2)).toString();
}

interface SquarePage {
  size: number;
  kb: number;
  metaDescription: string;
  metaUse: string;
  extra: string;
  uses: string[];
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
  faqs: { q: string; a: string }[];
}

/**
 * The four square sizes are asked for by different people for different reasons: 300 for avatars,
 * 500 for marketplace and messaging photos, 512 because it is a power of two that icon formats and
 * image models require, 1080 because Instagram says so. Each page is written about its own reason
 * rather than being the same text with the number changed.
 */
const squarePages: SquarePage[] = [
  {
    size: 300,
    kb: 100,
    metaDescription: "Resize a photo to exactly 300x300 pixels free, for avatars and thumbnails. Also explains why a 300x300 avatar can look soft on a phone screen.",
    metaUse: "profile pictures and thumbnails",
    extra: "300\u00d7300 is a common size for thumbnails and profile pictures.",
    uses: [
      "Profile pictures on forums and websites",
      "Product thumbnails in online stores",
      "App and directory listing icons",
      "Avatar images for email signatures",
    ],
    sections: [
      {
        heading: "Why 300\u00d7300 can look soft",
        paragraphs: [
          "300 pixels is small by modern standards, and the usual complaint about a 300\u00d7300 avatar is that it looks slightly fuzzy. That is almost always the display, not the file: most phones and laptops now have high-density screens that draw a 300-pixel image across 600 physical pixels, so the browser has to invent the difference.",
          "If a site shows your avatar larger than 300 pixels on screen, give it a bigger source where you can. Where 300\u00d7300 is a hard requirement, start from a sharp original rather than an already-small image \u2014 downscaling a large photo looks good, upscaling a small one never does.",
        ],
      },
      {
        heading: "Cropping a face into a square",
        paragraphs: [
          "Most 300\u00d7300 images are faces, and most will be displayed as circles. Browsers and apps crop a square avatar to a circle by cutting off the corners, which takes more from the edges than people expect.",
          "Leave a little room around the head rather than cropping tight to it. A face that fills the square completely loses the top of the head and the chin once it is rounded off.",
        ],
      },
    ],
    faqs: [
      { q: "How do I make a photo 300x300 pixels for free?", a: "Add the photo above \u2014 the size is already set to 300 \u00d7 300. Choose \u201cCrop to fill\u201d if the photo is not square, press \u201cApply\u201d and download. Free, no signup, no watermark." },
      { q: "Why does my 300x300 avatar look blurry on my phone?", a: "High-density screens draw a 300-pixel image across roughly 600 physical pixels, so it is being enlarged. The file is fine; the display is asking for more than it holds." },
      { q: "Can I enlarge a small photo to 300x300?", a: "You can, but it will not gain detail. Always start from the largest original you have and reduce it rather than scaling a small image up." },
      { q: "My avatar gets cut off in a circle. Why?", a: "Apps crop square avatars to circles by trimming the corners. Leave some space around the head when you crop so nothing important sits near the edges." },
      { q: "Is my image uploaded?", a: "No. Resizing happens in your browser and the image stays on your device." },
    ],
  },
  {
    size: 500,
    kb: 100,
    metaDescription: "Resize a photo to exactly 500x500 pixels free, for marketplace listings and messaging profile pictures. Crop or fit without stretching. No signup.",
    metaUse: "product photos and blog thumbnails",
    extra: "500\u00d7500 gives a sharp square image while keeping file size small.",
    uses: ["E-commerce product images", "Blog post thumbnails", "Marketplace listing photos", "Medium-size profile photos"],
    sections: [
      {
        heading: "500\u00d7500 for marketplace listings",
        paragraphs: [
          "Square is the default shape for product listings because it tiles neatly in a grid, and 500 \u00d7 500 is large enough to show a product clearly without slowing a page full of them. Several marketplaces set this as their minimum.",
          "Use \u201cFit inside\u201d rather than \u201cCrop to fill\u201d for products. Cropping a wide product photo into a square cuts the ends off the item; fitting it inside adds a white border and keeps the whole thing visible, which is what a buyer needs.",
        ],
      },
      {
        heading: "WhatsApp and messaging profile photos",
        paragraphs: [
          "500 \u00d7 500 is a good size for a messaging profile picture: sharp on a modern screen, small enough that it uploads instantly on a slow connection.",
          "Messaging apps re-compress whatever you give them, so there is no point sending a 4 MB photo. A clean 500 \u00d7 500 at moderate quality survives their processing better than a large file that gets crushed on the way through.",
        ],
      },
    ],
    faqs: [
      { q: "How do I make a photo 500x500 pixels for free?", a: "Add the photo above \u2014 the size is already set to 500 \u00d7 500. Choose \u201cFit inside\u201d to keep the whole picture or \u201cCrop to fill\u201d to fill the square, then download." },
      { q: "Should I crop or fit a product photo to 500x500?", a: "Fit inside. Cropping a wide product into a square cuts the ends off the item; fitting keeps the whole product visible with a white border around it." },
      { q: "Is 500x500 good for a WhatsApp profile picture?", a: "Yes. It is sharp on current screens and uploads quickly. Messaging apps re-compress images anyway, so a clean 500\u00d7500 beats sending a multi-megabyte photo." },
      { q: "How do I get a 500x500 image under 100 KB?", a: "Keep the size at 500 \u00d7 500, choose \u201cMax file size\u201d, enter 100 and pick JPG. The result size is shown before you download." },
      { q: "Will my image be stretched?", a: "Not if you use \u201cCrop to fill\u201d or \u201cFit inside\u201d. Both keep the original proportions." },
    ],
  },
  {
    size: 512,
    kb: 100,
    metaDescription: "Resize an image to exactly 512x512 pixels free, for app icons, Discord and Stable Diffusion. Why it is 512 and not 500, and which format to pick.",
    metaUse: "app icons, Discord and game assets",
    extra:
      "512\u00d7512 is the standard icon and texture size, and a power of two, which is why app stores, game engines and image models all ask for it.",
    uses: [
      "Android app icons and PWA manifest icons",
      "Discord server icons and custom emoji",
      "Game textures and Steam community assets",
      "Input images for Stable Diffusion and other image models",
    ],
    sections: [
      {
        heading: "Why it is 512 and not 500",
        paragraphs: [
          "512 is 2 to the power of 9, and that is the entire reason this size exists rather than a round 500. A power-of-two image halves cleanly all the way down \u2014 512, 256, 128, 64, 32, 16 \u2014 with every step landing on a whole pixel.",
          "Graphics hardware relies on that. Mipmaps, the pre-scaled copies a GPU uses to draw a texture at a distance, are generated by repeated halving, and a texture that does not halve cleanly has to be padded or resampled first. Icon sets work the same way: an Android launcher or a PWA manifest wants one 512 source it can derive every smaller size from.",
        ],
      },
      {
        heading: "512\u00d7512 for image models",
        paragraphs: [
          "Stable Diffusion and several other image models were trained at 512 \u00d7 512, and feeding them that size directly avoids an internal resize that softens fine detail. Even models that handle other sizes tend to behave most predictably at the one they were trained on.",
          "For these, use PNG rather than JPG. JPEG compression introduces artefacts that a model will happily treat as part of the image, and at this size the file is small enough that lossless costs you nothing.",
        ],
      },
      {
        heading: "Icons need transparency, photos do not",
        paragraphs: [
          "If you are making an app icon, a Discord emoji or anything that sits on a background you do not control, export PNG or WebP and keep the transparency. Saving as JPG fills every transparent pixel with white, which shows up as a white box the moment the icon lands on a dark theme.",
          "Use \u201cFit inside\u201d with a transparent border for a logo that is not square, so nothing gets trimmed off the edges.",
        ],
      },
    ],
    faqs: [
      { q: "Why do app stores and game engines ask for 512x512 instead of 500x500?", a: "512 is a power of two, so it halves cleanly to 256, 128, 64 and so on. GPUs build mipmaps by repeated halving, and icon sets derive every smaller size from the largest one, so a power-of-two source avoids padding and resampling." },
      { q: "Which format should I use for a 512x512 app icon?", a: "PNG or WebP, so the transparency survives. JPG fills transparent pixels with white, which appears as a white box on a dark background." },
      { q: "What format is best for Stable Diffusion inputs?", a: "PNG. JPEG artefacts get treated as real image content by the model, and at 512\u00d7512 a lossless file is small enough that there is no reason to compress." },
      { q: "How do I make a 512x512 image for free?", a: "Add your image above \u2014 the size is already set to 512 \u00d7 512. Choose \u201cFit inside\u201d for a logo or \u201cCrop to fill\u201d for a photo, then download." },
      { q: "Is my image uploaded?", a: "No. Everything runs in your browser." },
    ],
  },
  {
    size: 1080,
    kb: 200,
    metaDescription: "Resize a photo to exactly 1080x1080 pixels free for Instagram. Why posts look blurry, and why you should not compress hard before uploading.",
    metaUse: "Instagram posts, Facebook and WhatsApp",
    extra: "1080\u00d71080 is the recommended size for square Instagram posts.",
    uses: [
      "Instagram square posts (1080\u00d71080 is the recommended size)",
      "Facebook and LinkedIn square images",
      "WhatsApp status images",
      "Square ads and carousel slides",
    ],
    sections: [
      {
        heading: "1080 is Instagram's number",
        paragraphs: [
          "Instagram displays square posts at 1080 pixels wide, and anything larger gets resized on their servers before anyone sees it. Giving it exactly 1080 \u00d7 1080 means your own resize is the only one that happens, which is the sharper outcome.",
          "Anything smaller gets enlarged instead, and that is where posts look soft. A 640 \u00d7 640 image stretched to 1080 on a phone screen is visibly worse than the same photo prepared at full size.",
        ],
      },
      {
        heading: "Do not pre-compress hard before uploading",
        paragraphs: [
          "Social platforms re-encode every image they receive. If you hand them a heavily compressed file, they compress an already-damaged image again, and the artefacts compound. The result is the blotchy look on skin and flat colours that people blame on the platform.",
          "Upload at a reasonable quality and let the platform do its own compression once. The 200 KB target on this page is comfortable for 1080 \u00d7 1080 \u2014 use it if you have an upload limit, but do not push far below it for social posts.",
        ],
      },
      {
        heading: "Fit inside to post a photo uncropped",
        paragraphs: [
          "Instagram will crop a landscape or portrait photo into a square for you, taking the decision out of your hands. Choosing \u201cFit inside\u201d here puts the whole photo inside the square with a border, so the composition stays as you framed it.",
          "A white border works for most feeds; pick a transparent border and export PNG if you want to place it on a coloured background instead.",
        ],
      },
    ],
    faqs: [
      { q: "What size should an Instagram square post be?", a: "1080 \u00d7 1080 pixels. Instagram displays square posts at 1080 wide and resizes anything larger on its own servers, so matching it exactly gives the sharpest result." },
      { q: "Why do my Instagram photos look blurry?", a: "Usually the image was smaller than 1080 wide and got enlarged, or it was heavily compressed before upload and the platform compressed it again. Upload at 1080\u00d71080 and at a reasonable quality." },
      { q: "How do I post a photo on Instagram without cropping it?", a: "Choose \u201cFit inside\u201d here. The whole photo is placed inside a 1080 \u00d7 1080 square with a border, so Instagram has nothing left to crop." },
      { q: "How do I get a 1080x1080 image under 200 KB?", a: "Keep the size at 1080 \u00d7 1080, choose \u201cMax file size\u201d, enter 200 and pick JPG. The final size is shown before you download." },
      { q: "Is my image uploaded to a server?", a: "No. The resize runs in your browser and the image stays on your device." },
    ],
  },
];

function squarePage({ size, uses, extra, metaUse, kb, sections, faqs, metaDescription }: SquarePage): Tool {
  return {
    slug: `resize-image-${size}x${size}`,
    category: "image",
    name: `Resize Image to ${size}\u00d7${size}`,
    h1: `Resize Image to ${size}\u00d7${size} Pixels`,
    title: `Resize Image to ${size}x${size} Pixels Online \u2013 Free`,
    metaDescription,
    updated: "2026-12-09",
    short: `Make a ${size}\u00d7${size} square image in one step.`,
    intro: `Resize a photo to exactly ${size} \u00d7 ${size} pixels. The width and height are already set; just add your image and download the result. ${extra} Need a file size limit too? This ${size}x${size} image converter can also keep the JPG under ${kb} KB.`,
    widget: { type: "image-resize", width: size, height: size, focus: "resize" },
    howTo: [
      "Add your image.",
      `The size is set to ${size} \u00d7 ${size}. If your image is not square, choose \u201cCrop to fill\u201d to avoid stretching, or \u201cFit inside\u201d to keep the full image.`,
      "Pick an output format and quality.",
      "Press \u201cApply\u201d and download the resized image.",
    ],
    sections: [
      { heading: `Where ${size}\u00d7${size} images are used`, list: uses },
      ...sections,
      {
        heading: `${size}x${size} pixels in inches and aspect ratio`,
        paragraphs: [
          `${size} \u00d7 ${size} pixels is a 1:1 (square) aspect ratio. Its size in inches depends on the DPI: at 300 DPI (print) it is ${inches(size, 300)} \u00d7 ${inches(size, 300)} inches, and at 96 DPI (a typical screen) it is about ${inches(size, 96)} \u00d7 ${inches(size, 96)} inches. Websites and apps only look at the pixel size, so ${size}x${size} px is what matters online.`,
        ],
      },
    ],
    faqs,
    related: ["image-resizer", "resize-image-300x300", "resize-image-500x500", "resize-image-512x512", "resize-image-1080x1080", "compress-image", "image-converter"].filter(
      (s) => s !== `resize-image-${size}x${size}`,
    ),
    keywords: [
      `resize image ${size}x${size}`,
      `resize image to ${size}x${size} pixels`,
      `${size}x${size} image resizer`,
      `how to resize image ${size}x${size}`,
      `resize image ${size}x${size} free`,
    ],
  };
}

export const resizeTools: Tool[] = [
  {
    slug: "image-resizer",
    category: "image",
    name: "Image Resizer & Compressor",
    h1: "Image Resizer & Compressor",
    title: "Image Resizer Free – Pixels, Percentage or Exact KB",
    updated: "2026-12-09",
    metaDescription:
      "Image resizer free, by pixels, percentage or an exact KB target (20KB-500KB). Bulk-resize several photos at once. No signup, no watermark, runs in your browser.",
    short: "Resize images and reduce file size in seconds.",
    intro:
      "Short answer: pick a preset (like 1080×1080) or type an exact width/height, or switch to \"Max file size\" to hit a KB target instead — press Apply and the resized image downloads with its new size shown before you commit. Add several photos at once for a bulk resize; nothing is uploaded.",
    widget: { type: "image-resize" },
    primary: true,
    howTo: [
      "Add an image (JPG, JPEG, PNG, WebP, AVIF, GIF, BMP or iPhone HEIC).",
      "Choose how to resize: by width, height, width + height, or percentage – or tap a preset such as 1080×1080.",
      "Choose compression: a quality level, or “Max file size” to resize the image to a size in KB.",
      "Pick the output format, press “Apply”, check the new size and download.",
    ],
    sections: [
      {
        heading: "Resize image in KB (20KB, 50KB, 100KB, 200KB, 500KB)",
        paragraphs: [
          "Online forms for jobs, exams, visas and banks often accept photos only up to a fixed size such as 20 KB, 50 KB, 100 KB or 200 KB. Switch to “Max file size”, type the limit and press “Apply”. The image resizer searches for the highest quality that stays under your limit and shows the final size in KB.",
          "For very small limits like 20 KB or 30 KB, also reduce the width to about 300–600 pixels – a photo that is thousands of pixels wide cannot look good at 20 KB. If the limit cannot be reached, the tool tells you instead of silently failing.",
        ],
      },
      {
        heading: "Resize image in pixels or percentage",
        paragraphs: [
          "Enter an exact width and height in pixels, set only the width or height and let the other side follow automatically, or scale by percentage (for example 50%). “Lock aspect ratio” keeps the picture from being stretched.",
          "When the new shape differs from the original, choose “Crop to fill” to fill the frame from the center, “Fit inside” to keep the whole picture, or “Stretch”.",
        ],
      },
      {
        heading: "Resize photos for WhatsApp DP, Instagram and YouTube",
        list: [
          "WhatsApp DP: a square image such as 500×500 – use “Fit inside” to resize without cropping.",
          "Instagram post: 1080×1080 (square) – use “Fit inside” to post a full photo without cropping.",
          "Facebook, LinkedIn and blog link previews: 1200×630.",
          "YouTube thumbnail and HD wallpapers: 1920×1080 (or 1280×720).",
        ],
      },
      {
        heading: "Resize and compress without losing quality",
        paragraphs: [
          "Making an image smaller in pixels keeps it sharp; this resizer uses step-by-step high-quality downscaling. For compression, a quality of 80–90% is visually identical to the original for most photos while the file becomes several times smaller.",
          "Phone photos are often 3–6 MB. Resizing to 1600 pixels wide and saving as JPG at 80% usually brings them under 300 KB with no visible difference on screen. To convert MB to KB, simply set the maximum size in KB.",
        ],
      },
      {
        heading: "Bulk image resizer: many photos, one setting",
        paragraphs: [
          "Add a whole batch of photos rather than one at a time — the same width, percentage or KB target applies to every file in the batch, and \"Download All\" packages the results into a single ZIP. Useful for preparing a folder of product photos or a camera roll's worth of images in one pass instead of repeating the same steps per file.",
        ],
      },
      {
        heading: "Works on Android, iPhone and PC",
        paragraphs: [
          "No app download is needed. Open this page in Chrome, Safari, Edge or Firefox on any phone or computer, pick a photo from your gallery or files, and download the resized image.",
        ],
      },
    ],
    formats: [
      { name: "Input", desc: "JPG, JPEG, JFIF, PNG, WebP, AVIF, GIF (first frame), BMP, TIFF, HEIC/HEIF" },
      { name: "Output", desc: "JPG, PNG, WebP, AVIF" },
      { name: "Presets", desc: "100×100, 300×300, 500×500, 1080×1080, 1200×630, 1920×1080" },
    ],
    examples: [
      "Resize a passport-size photo to under 50 KB for an exam or job application form.",
      "Reduce a 4 MB phone photo to 200 KB for email or WhatsApp.",
      "Resize a product photo to 1080×1080 for Instagram without cropping.",
      "Create a 1200×630 image for a blog post’s social preview.",
    ],
    faqs: [
      { q: "How do I resize an image to 20 KB or 50 KB?", a: "Add the image, choose “Max file size”, enter 20 or 50 and press “Apply”. For 20 KB, also set the width to around 300–500 pixels. Then download the result." },
      { q: "Can I resize an image without losing quality?", a: "Reducing pixel size keeps images sharp, and compression at 80–90% quality is not visible to the eye. Avoid enlarging images beyond their original size, which can make them blurry." },
      { q: "Is this image resizer free?", a: "Yes. It is completely free, needs no account and adds no watermark." },
      { q: "How do I resize a photo for WhatsApp DP without cropping?", a: "Choose “Width + Height”, enter 500 × 500, and select “Fit inside”. The whole photo stays visible with a border instead of being cropped." },
      { q: "What does “Lock aspect ratio” do?", a: "It keeps width and height in the same proportion so the image is not stretched. Change one value and the other updates automatically." },
      { q: "Why can’t I reach my target size with PNG?", a: "PNG is lossless and has no quality setting. Choose JPG or WebP, or reduce the dimensions." },
      { q: "Are my images uploaded?", a: "No. The image is processed in your browser and never leaves your device." },
    ],
    related: ["resize-image-300x300", "resize-image-500x500", "resize-image-512x512", "resize-image-1080x1080", "compress-image", "reduce-image-size", "image-converter", "compress-jpg"],
    keywords: ["image resizer", "image resizer free online", "bulk image resizer", "image resizer with pixel", "image resizer for instagram"],
  },
  {
    slug: "compress-image",
    category: "image",
    name: "Image Compressor",
    h1: "Image Compressor – Compress Image to KB",
    title: "Compress Image Free – Any Size in KB, No Quality Loss",
    updated: "2026-12-09",
    metaDescription:
      "Compress an image online free to any exact size in KB (20, 50, 100, 200+). JPG, PNG and WebP supported, quality compared before you download. No signup.",
    short: "Reduce image file size with minimal quality loss.",
    intro:
      "Short answer: switch to \"Max file size\", type the KB limit your form needs, and this compressor automatically finds the highest quality JPG that still fits under it — compare the before/after size right on the page before downloading. Nothing is uploaded; your browser does the work.",
    widget: { type: "image-resize", focus: "compress" },
    popular: true,
    howTo: [
      "Add your image (JPG, PNG, WebP, HEIC and more).",
      "Use the quality slider, or switch to “Max file size” and enter a limit in KB.",
      "For very small sizes, also reduce the width (for example to 500 pixels).",
      "Press “Apply”, check the before/after size and download.",
    ],
    sections: [
      {
        heading: "Compress image to a specific size in KB",
        list: [
          "Compress image to 20 KB or 25 KB: signatures and small photos for exam forms – set the width to about 300–400 px.",
          "Compress image to 50 KB: passport-size photos for job and admission portals.",
          "Compress image to 100 KB: ID cards, certificates and profile photos.",
          "Compress image to 200 KB or 500 KB: documents and full-size photos for online applications.",
          "Compress image below 1 MB or 2 MB: email attachments and website uploads.",
        ],
      },
      {
        heading: "How image compression works",
        paragraphs: [
          "Lossy formats such as JPG, WebP and AVIF remove details the eye is unlikely to notice. Lowering quality from 100% to 80% often halves the file size with little visible change. Below about 60%, blockiness and color banding become noticeable.",
          "Switching format can help too: the same photo saved as WebP or AVIF is usually smaller than as JPG. Compressing from MB to KB works best when you also reduce the pixel size to what you actually need.",
        ],
      },
      {
        heading: "Compress images for websites",
        paragraphs: [
          "Smaller images make pages load faster, which improves user experience and Core Web Vitals. For website photos, use WebP at 75–85% quality and keep large hero images under about 200 KB.",
        ],
      },
    ],
    faqs: [
      { q: "How do I compress an image to 100 KB?", a: "Add your image, choose “Max file size”, type 100 and press “Apply”. The compressor picks the highest quality under 100 KB. Download the result." },
      { q: "How much can I reduce my image size?", a: "Typical phone photos shrink by 60–90% when resized to screen size and saved at 75–85% quality." },
      { q: "Will compressing reduce image quality?", a: "Slightly, but at 75–90% quality the difference is usually not visible. Very small targets such as 20 KB need lower quality and smaller dimensions." },
      { q: "Can I compress a PNG?", a: "PNG is lossless, so compression options are limited. Converting a PNG photo to JPG or WebP gives much smaller files." },
      { q: "Is the image compressor free and safe?", a: "Yes. It is free, needs no signup, and your images are compressed in your browser without being uploaded." },
      { q: "Is there a limit on file size?", a: "Images up to 50 MB can be processed." },
    ],
    related: ["compress-image-to-20kb", "compress-image-to-50kb", "compress-image-to-100kb", "compress-image-to-200kb", "image-resizer", "reduce-image-size"],
    keywords: ["compress image", "compress image free", "online compress image", "compress image size", "how to compress image"],
  },
  {
    slug: "compress-jpg",
    category: "image",
    name: "Compress JPG",
    h1: "Compress JPG",
    title: "Compress JPG File Free – Below 50KB, 100KB, 200KB",
    updated: "2026-12-09",
    metaDescription:
      "Compress JPG and JPEG images online free: reduce JPG file size below 20KB, 50KB, 100KB or 200KB, or by quality, and resize in the same step. No signup.",
    short: "Shrink JPG and JPEG photos for upload or email.",
    intro:
      "Short answer: add your JPG, either lower the quality slider or type a \"Max file size\" in KB, press Apply, and the compressed JPG downloads at the size shown — resize the dimensions in the same step if the form needs an exact pixel size too.",
    widget: { type: "image-resize", focus: "compress", format: "jpg" },
    howTo: [
      "Add your JPG photo.",
      "Lower the quality slider, or set a maximum size in KB.",
      "Press “Apply” and download the compressed JPG.",
    ],
    sections: [
      {
        heading: "Recommended JPG quality settings",
        list: [
          "90%: near-original quality, for printing or archiving.",
          "80%: best all-round setting for websites and sharing.",
          "60–70%: small files for strict upload limits; slight artifacts may appear.",
        ],
      },
      {
        heading: "Compress JPG below a size in KB",
        paragraphs: [
          "Choose “Max file size” and type the limit from your form. The tool picks the highest quality that stays below it. Typical limits and the width that works well:",
        ],
        list: [
          "Below 20–30 KB: signatures and tiny photos – about 300–400 px wide.",
          "Below 50 KB: passport-size photos – about 400–600 px wide.",
          "Below 100 KB: ID cards and profile photos – about 800–1000 px wide.",
          "Below 200–500 KB: full photos and documents – up to 1600 px wide.",
        ],
      },
      {
        heading: "Compress and resize JPG together",
        paragraphs: [
          "Reducing the dimensions is the most effective way to shrink a JPG. Pick “Width” or “Width + Height” in the Resize section and set a size in KB at the same time; one click applies both.",
        ],
      },
    ],
    faqs: [
      { q: "How do I compress a JPG to 100 KB?", a: "Add the JPG, choose “Max file size”, type 100 and press “Apply”. Download the result once it shows 100 KB or less." },
      { q: "Can I compress a JPG without losing quality?", a: "At 80–90% quality most photos look identical to the original while becoming much smaller. Very small targets like 20 KB need lower quality and smaller dimensions." },
      { q: "Does compressing a JPG twice reduce quality?", a: "Yes, each lossy save loses a little detail. Compress from the original file when possible." },
      { q: "Is it free and does it work on mobile?", a: "Yes. It is free, needs no signup, and works in Chrome and Safari on Android and iPhone." },
    ],
    related: ["compress-image-to-50kb", "compress-image-to-100kb", "compress-image", "reduce-image-size", "compress-png", "jpg-to-webp"],
    keywords: ["compress jpg", "compress jpg online", "compress jpg free", "how to compress jpg", "compress jpg file size"],
  },
  {
    slug: "compress-png",
    category: "image",
    name: "Compress PNG",
    h1: "Compress PNG",
    title: "Compress PNG File Size Online – Free, No Upload",
    updated: "2026-12-09",
    metaDescription:
      "Compress PNG file size online free: resize the dimensions or convert to WebP to keep transparency at a fraction of the size. Runs in your browser only.",
    short: "Make PNG images smaller while keeping transparency.",
    intro:
      "Short answer: PNG has no quality slider like JPG, so the two things that actually shrink file size are reducing the pixel dimensions and converting to WebP. Pick WebP output below (preselected) if you need to keep a transparent background at a smaller size — everything processes on this device, nothing is uploaded.",
    widget: { type: "image-resize", focus: "compress", format: "webp" },
    howTo: [
      "Add your PNG image.",
      "WebP output is preselected because it keeps transparency and compresses well. Choose PNG if you must keep the PNG format.",
      "Reduce the dimensions if the image is larger than needed.",
      "Press “Apply” and download.",
    ],
    sections: [
      {
        heading: "Why a PNG won't just compress like a JPG",
        paragraphs: [
          "PNG is a lossless format, so there's no quality slider to drag down the way there is with JPG — every pixel is stored exactly, which is exactly why screenshots and logos saved as PNG balloon in size. The two things that actually move the needle are reducing the pixel dimensions and switching to a more efficient format.",
          "If the image must stay PNG — some CMS and upload forms insist on it — re-encoding through this tool at the same dimensions can still trim a few percent by stripping unused metadata and color-palette bloat left behind by screenshot tools and old editors.",
        ],
      },
      {
        heading: "Why WebP is preselected here",
        paragraphs: [
          "WebP keeps full transparency support — so a logo or icon with a transparent background still displays correctly — while typically landing at 25–50% of the equivalent PNG's size for the same image. That gap is largest on photographic PNGs (screenshots with photos embedded, scanned graphics); it's smaller on simple flat-color logos, which PNG already handles reasonably well.",
        ],
      },
      {
        heading: "A browser-only alternative to upload-based PNG compressors",
        paragraphs: [
          "Tools like TinyPNG compress by uploading your file to a server and sending back a smaller copy — fine for a handful of public images, but it means the file leaves your device. Everything above runs with WebAssembly in this browser tab instead, so a PNG with private or confidential content never has to leave your computer to get smaller.",
        ],
      },
      {
        heading: "When to pick JPG instead",
        paragraphs: [
          "If the PNG has no transparent areas — a screenshot of a document, say — JPG often compresses smaller still than WebP, and it's accepted by literally every upload form and image viewer. Reserve WebP for anything where the transparent background actually needs to survive.",
        ],
      },
    ],
    faqs: [
      { q: "What's the fastest way to compress a PNG's file size online?", a: "Add it here — WebP output is preselected, which typically lands at 25–50% of the original PNG's size while keeping transparency, with no upload step." },
      { q: "Will WebP keep my transparent background?", a: "Yes. WebP fully supports transparency." },
      { q: "Can I keep the PNG format?", a: "Yes. Select PNG as the output format and reduce dimensions to make it smaller." },
      { q: "How do I compress a PNG without losing quality?", a: "Reduce the pixel dimensions rather than the format — PNG itself has no lossy quality setting, so resizing down is the only way to shrink it while staying pixel-perfect at the new size." },
      { q: "Why is my screenshot PNG so much bigger than a photo of the same size?", a: "Screenshots often contain sharp text and UI edges, which compress worse under PNG's algorithm than the smooth gradients in a typical photo. Converting to WebP usually closes most of that gap." },
    ],
    related: ["compress-image", "png-to-webp", "compress-jpg", "image-resizer"],
    keywords: ["compress png", "compress png file size", "compress png file", "online compress png", "compress png images"],
  },
  {
    slug: "compress-webp",
    category: "image",
    name: "Compress WebP",
    h1: "Compress WebP",
    title: "Compress WebP Images Free – Page Speed Optimizer",
    updated: "2026-12-09",
    metaDescription:
      "Compress WebP images further for faster websites. Adjust quality or set a target size in KB. Free and processed in your browser.",
    short: "Optimize WebP images for even faster pages.",
    intro:
      "Short answer: add your .webp file, lower the quality slider to around 75–85% or set a max file size in KB, press Apply, and a smaller WebP downloads with transparency intact — re-saving an already-WebP export this way routinely cuts it in half.",
    widget: { type: "image-resize", focus: "compress", format: "webp" },
    howTo: ["Add your WebP image.", "Set quality (70–80% is common for photos) or a maximum file size.", "Press “Apply” and download."],
    sections: [
      {
        heading: "Why a WebP export can still be compressed further",
        paragraphs: [
          "Design tools and CMS plugins that auto-convert images to WebP often do it at a conservative 90–100% quality to play it safe, which leaves real size on the table. Re-saving that same WebP at 75–85% quality typically halves the file again with no visible difference on a normal screen.",
          "For a website, treat 200 KB as a reasonable ceiling for a large hero image and 50 KB for a thumbnail or card image; anything heavier is worth running back through here before it ships.",
        ],
      },
      {
        heading: "AVIF as the next step down in size",
        paragraphs: [
          "AVIF typically beats WebP by another 20–30% at a comparable visual quality, and this tool can output it directly instead of WebP. The trade-off is encode time — AVIF takes noticeably longer to compress than WebP — which matters if you're batch-processing dozens of images but not for a one-off save.",
        ],
      },
    ],
    faqs: [
      { q: "Is AVIF smaller than WebP?", a: "Often yes, by 20–30%. You can choose AVIF as output to compare." },
      { q: "Will transparency be kept?", a: "Yes, if you keep WebP or choose AVIF/PNG as output." },
      { q: "Why is my WebP from a CMS plugin still large?", a: "Many auto-conversion plugins export at 90–100% quality to stay safe. Re-saving at 75–85% here usually cuts the size in half with no visible difference." },
      { q: "Is my image uploaded to a server?", a: "No. Compression runs in your browser; the file stays on your device." },
    ],
    related: ["compress-image", "png-to-webp", "jpg-to-webp", "image-resizer"],
    keywords: ["compress webp", "compress webp image", "webp optimizer", "reduce webp file size", "compress webp online free"],
  },
  {
    slug: "reduce-image-size",
    category: "image",
    name: "Reduce Image Size in KB",
    h1: "Reduce Photo Size in KB (MB to KB)",
    title: "Reduce Image Size Free – MB to KB Photo Reducer",
    updated: "2026-12-09",
    metaDescription:
      "Photo size reducer for online forms: reduce image size from MB to KB, e.g. under 20 KB, 50 KB or 100 KB for job, exam and visa applications. Free, no signup.",
    short: "Get any image under an exact KB limit.",
    intro:
      "Short answer: add your photo, type the KB limit your form asks for (20, 50 or 100 KB are common), press Apply, and the tool finds the highest quality that still lands under that limit — if a very tight limit can't be hit at full size, it also lowers the width so the target is still reachable.",
    widget: { type: "image-resize", focus: "compress", format: "jpg", maxKB: 100 },
    howTo: [
      "Add your photo, signature or document image.",
      "“Max file size” is selected. Enter the limit from your form, for example 50.",
      "If the limit is very small, also reduce the width (for example to 600 pixels).",
      "Press “Apply” and download the image.",
    ],
    sections: [
      {
        heading: "Common upload limits",
        list: [
          "Exam and job application photos: often 20–50 KB.",
          "Scanned signatures: often 10–30 KB.",
          "ID documents and certificates: often 100–300 KB.",
          "Email attachments: keep images under 1 MB each for easy sending.",
        ],
      },
      {
        heading: "If the size limit cannot be reached",
        paragraphs: [
          "Very small limits require smaller dimensions as well as compression. A 3000-pixel-wide photo cannot fit into 20 KB with acceptable quality, but a 400-pixel-wide version usually can. The tool tells you when the limit is not met so you can lower the width.",
        ],
      },
    ],
    faqs: [
      { q: "Can I reduce an image to 20 KB?", a: "Yes, in most cases. Enter 20 as the max size and reduce the width to around 300–500 pixels." },
      { q: "Which format gives the smallest size?", a: "AVIF and WebP are the smallest, but many forms only accept JPG. JPG is preselected for compatibility." },
      { q: "Does the form also require specific pixel dimensions?", a: "If so, set the width and height first, then the max size." },
    ],
    related: ["compress-image-to-20kb", "compress-image-to-50kb", "compress-image-to-100kb", "compress-image", "image-resizer", "compress-pdf-to-100kb"],
    keywords: ["reduce image size", "reduce image size in kb", "reduce image size online", "how to reduce image size", "reduce image size for free"],
  },
  ...squarePages.map(squarePage),
];
