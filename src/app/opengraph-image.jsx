import { createSocialPreviewImage } from '../lib/og-image';
import { OG_IMAGE_ALT } from '../lib/site';

export const alt = OG_IMAGE_ALT;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return createSocialPreviewImage();
}
