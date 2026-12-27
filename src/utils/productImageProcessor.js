/**
 * Product Image Management:
 * 1. Standardization: Normalizes every product image to a consistent 800x600 (4:3)
 *    studio canvas (#070E1D) using high-quality contain-scaling with padding so
 *    hardware is never cropped and all product cards align uniformly.
 * 2. Optimization: Encodes to WebP (quality 0.85, with JPEG fallback) to
 *    significantly reduce payload size while preserving visual clarity.
 */

export const PRODUCT_IMAGE_SPEC = {
  width: 800,
  height: 600,
  aspectRatio: "4:3",
  paddingRatio: 0.06, // 6% breathing room around product edges
  backgroundColor: "#070E1D",
  format: "image/webp",
  quality: 0.85,
};

const loadImageFromFile = (file) =>
  new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    img.src = objectUrl;
  });

const canvasToBlob = (canvas, mimeType, quality) =>
  new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });

export async function processProductImage(file, customOptions = {}) {
  if (!file || !file.type?.startsWith("image/")) {
    throw new Error("Invalid image file");
  }

  // Skip vector SVGs
  if (file.type === "image/svg+xml") {
    return {
      file,
      originalSize: file.size,
      optimizedSize: file.size,
      savingsPercent: 0,
      width: PRODUCT_IMAGE_SPEC.width,
      height: PRODUCT_IMAGE_SPEC.height,
    };
  }

  const opts = { ...PRODUCT_IMAGE_SPEC, ...customOptions };
  const img = await loadImageFromFile(file);

  const canvas = document.createElement("canvas");
  canvas.width = opts.width;
  canvas.height = opts.height;

  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Standardized dark studio background matching product card media frames
  ctx.fillStyle = opts.backgroundColor;
  ctx.fillRect(0, 0, opts.width, opts.height);

  // Contain-fit inside padded safe area so product edges never clip
  const padX = opts.width * opts.paddingRatio;
  const padY = opts.height * opts.paddingRatio;
  const maxW = opts.width - padX * 2;
  const maxH = opts.height - padY * 2;

  const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight);
  const drawW = Math.round(img.naturalWidth * scale);
  const drawH = Math.round(img.naturalHeight * scale);
  const offsetX = Math.round((opts.width - drawW) / 2);
  const offsetY = Math.round((opts.height - drawH) / 2);

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

  // Try WebP first; fallback to JPEG if browser cannot encode WebP
  let mimeType = opts.format;
  let ext = "webp";
  let blob = await canvasToBlob(canvas, mimeType, opts.quality);

  if (!blob || blob.type !== mimeType) {
    mimeType = "image/jpeg";
    ext = "jpg";
    blob = await canvasToBlob(canvas, mimeType, opts.quality);
  }

  if (!blob) {
    return {
      file,
      originalSize: file.size,
      optimizedSize: file.size,
      savingsPercent: 0,
      width: opts.width,
      height: opts.height,
    };
  }

  const baseName = file.name.replace(/\.[^/.]+$/, "");
  const optimizedFile = new File([blob], `${baseName}.${ext}`, {
    type: mimeType,
    lastModified: Date.now(),
  });

  const savingsPercent =
    file.size > 0
      ? Math.max(
          0,
          Math.round(((file.size - optimizedFile.size) / file.size) * 100),
        )
      : 0;

  return {
    file: optimizedFile,
    originalSize: file.size,
    optimizedSize: optimizedFile.size,
    savingsPercent,
    width: opts.width,
    height: opts.height,
  };
}

