import { createBrandImage, ogAlt, ogContentType, ogSize } from '@/lib/brand-image'

export const alt = ogAlt
export const size = ogSize
export const contentType = ogContentType

export default function OpenGraphImage() {
  return createBrandImage()
}
