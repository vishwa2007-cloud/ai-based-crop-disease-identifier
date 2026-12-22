export type ImageValidationError = 'invalidType' | 'readError';

export interface ProcessedLeafImage {
  dataUrl: string;
  fileName: string;
  sizeBytes: number;
}

const IMAGE_EXTENSIONS = new Set([
  'jpg',
  'jpeg',
  'png',
  'webp',
  'gif',
  'bmp',
  'heic',
  'heif',
  'avif',
  'tif',
  'tiff',
]);

export async function validateAndPrepareLeafImage(
  file: File,
): Promise<{ ok: true; image: ProcessedLeafImage } | { ok: false; error: ImageValidationError }> {
  const mime = (file.type || '').toLowerCase();
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const isImage = mime.startsWith('image/') || IMAGE_EXTENSIONS.has(ext) || !mime;

  if (!isImage) {
    return { ok: false, error: 'invalidType' };
  }

  try {
    const rawDataUrl = await readFileAsDataUrl(file);
    // Automatically optimize huge camera photos in the browser without rejecting them
    let preparedDataUrl = rawDataUrl;
    try {
      preparedDataUrl = await resizeForUpload(rawDataUrl, 1280);
    } catch {
      preparedDataUrl = rawDataUrl;
    }

    return {
      ok: true,
      image: {
        dataUrl: preparedDataUrl,
        fileName: file.name || 'leaf-photo.jpg',
        sizeBytes: file.size,
      },
    };
  } catch {
    return { ok: false, error: 'readError' };
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('Read error'));
    reader.readAsDataURL(file);
  });
}

function resizeForUpload(dataUrl: string, maxEdge: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const { naturalWidth: w, naturalHeight: h } = img;
      if (!w || !h) {
        reject(new Error('Invalid image dimensions'));
        return;
      }
      const scale = Math.min(1, maxEdge / Math.max(w, h));
      const targetW = Math.max(1, Math.round(w * scale));
      const targetH = Math.max(1, Math.round(h * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);
      resolve(canvas.toDataURL('image/jpeg', 0.86));
    };
    img.onerror = () => reject(new Error('Could not decode image'));
    img.src = dataUrl;
  });
}
