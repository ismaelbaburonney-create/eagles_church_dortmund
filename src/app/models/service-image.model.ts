export type ServiceImageCategory =
  | 'Sunday Service'
  | 'Christmas Service'
  | 'Prayer Oil Anointing Service'
  | 'Memorial Service'
  | 'Easter Service';

export interface ServiceCategoryOption {
  value: ServiceImageCategory;
  translationKey: string;
}

export const SERVICE_IMAGE_CATEGORIES: readonly ServiceCategoryOption[] = [
  { value: 'Sunday Service', translationKey: 'SERVICE_GALLERY.CATEGORIES.SUNDAY_SERVICE' },
  { value: 'Christmas Service', translationKey: 'SERVICE_GALLERY.CATEGORIES.CHRISTMAS_SERVICE' },
  { value: 'Prayer Oil Anointing Service', translationKey: 'SERVICE_GALLERY.CATEGORIES.PRAYER_OIL_ANOINTING_SERVICE' },
  { value: 'Memorial Service', translationKey: 'SERVICE_GALLERY.CATEGORIES.MEMORIAL_SERVICE' },
  { value: 'Easter Service', translationKey: 'SERVICE_GALLERY.CATEGORIES.EASTER_SERVICE' },
] as const;

export interface ServiceImage {
  id?: string;
  title: string;
  description: string;
  category: ServiceImageCategory;
  imageBase64: string;
  isPublished: boolean;
  createdAt?: any;
  updatedAt?: any;
}

const CATEGORY_KEY_MAP = new Map<string, string>(
  SERVICE_IMAGE_CATEGORIES.map(option => [option.value, option.translationKey])
);

/** Returns the ngx-translate key for a canonical service category name. */
export function getCategoryTranslationKey(category: string): string {
  return CATEGORY_KEY_MAP.get(category) ?? category;
}

/** Converts Firestore Timestamp / Date / numeric timestamp to epoch milliseconds. */
export function getTimestampMillis(value: any): number {
  if (!value) return 0;
  if (typeof value.toMillis === 'function') return value.toMillis();
  if (typeof value.seconds === 'number') {
    return value.seconds * 1000 + Math.floor((value.nanoseconds ?? 0) / 1_000_000);
  }
  if (value instanceof Date) return value.getTime();
  if (typeof value === 'number') return value;
  const parsed = Date.parse(String(value));
  return Number.isNaN(parsed) ? 0 : parsed;
}

/** Returns a Date instance from a Firestore Timestamp / Date / numeric timestamp, or null. */
export function getCreatedAtDate(value: any): Date | null {
  const millis = getTimestampMillis(value);
  return millis > 0 ? new Date(millis) : null;
}

/** Returns a new array sorted by createdAt (falling back to updatedAt) newest-first or oldest-first. */
export function sortServiceImages(
  images: ServiceImage[],
  order: 'newest' | 'oldest' = 'newest'
): ServiceImage[] {
  return [...images].sort((a, b) => {
    const timeA = getTimestampMillis(a.createdAt) || getTimestampMillis(a.updatedAt);
    const timeB = getTimestampMillis(b.createdAt) || getTimestampMillis(b.updatedAt);
    return order === 'newest' ? timeB - timeA : timeA - timeB;
  });
}

/** Returns a new array sorted by createdAt (falling back to updatedAt) descending. */
export function sortServiceImagesNewestFirst(images: ServiceImage[]): ServiceImage[] {
  return sortServiceImages(images, 'newest');
}

const MAX_RAW_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB max input file
const MAX_SAFE_BASE64_LENGTH = 780_000; // Leaves comfortable headroom below Firestore's 1 MiB document limit
const MAX_IMAGE_DIMENSION = 1400;
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']);
const ALLOWED_EXTENSIONS = /\.(jpe?g|png|webp)$/i;

/**
 * Validates JPG/JPEG/PNG/WebP image type & raw file size, reads via FileReader.readAsDataURL(),
 * and automatically optimizes large photos so the Base64 string fits safely under Firestore's 1 MiB limit.
 */
export function readAndOptimizeImageAsBase64(file: File): Promise<string> {
  const isAllowedType =
    ALLOWED_MIME_TYPES.has(file.type.toLowerCase()) || ALLOWED_EXTENSIONS.test(file.name);
  if (!isAllowedType) {
    return Promise.reject(new Error('INVALID_IMAGE_TYPE'));
  }

  if (file.size > MAX_RAW_FILE_SIZE_BYTES) {
    return Promise.reject(new Error('RAW_FILE_TOO_LARGE'));
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error('IMAGE_READ_FAILED'));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      if (!dataUrl) {
        reject(new Error('IMAGE_READ_FAILED'));
        return;
      }

      if (dataUrl.length <= MAX_SAFE_BASE64_LENGTH) {
        resolve(dataUrl);
        return;
      }

      compressDataUrl(dataUrl)
        .then(compressed => {
          if (compressed.length > MAX_SAFE_BASE64_LENGTH) {
            reject(new Error('IMAGE_TOO_LARGE'));
            return;
          }
          resolve(compressed);
        })
        .catch(() => reject(new Error('IMAGE_READ_FAILED')));
    };

    reader.readAsDataURL(file);
  });
}

function compressDataUrl(dataUrl: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error('IMAGE_READ_FAILED'));
    img.onload = () => {
      const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(img.width, img.height));
      const targetWidth = Math.max(1, Math.round(img.width * scale));
      const targetHeight = Math.max(1, Math.round(img.height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('IMAGE_READ_FAILED'));
        return;
      }

      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      for (const quality of [0.82, 0.72, 0.6, 0.48]) {
        const candidate = canvas.toDataURL('image/jpeg', quality);
        if (candidate.length <= MAX_SAFE_BASE64_LENGTH) {
          resolve(candidate);
          return;
        }
      }

      resolve(canvas.toDataURL('image/jpeg', 0.4));
    };
    img.src = dataUrl;
  });
}
