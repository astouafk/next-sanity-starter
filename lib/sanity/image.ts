// EMPLACEMENT: /lib/sanity/image.ts

import imageUrlBuilder from '@sanity/image-url'
import { SanityImageSource } from '@sanity/image-url/lib/types/types'
import { client } from './client'

const builder = imageUrlBuilder(client)

/**
 * Generate Sanity image URL
 * @param source - Sanity image reference
 * @returns Image URL builder
 */
export function urlFor(source: SanityImageSource) {
  return builder.image(source)
}

/**
 * Get optimized image URL with dimensions
 * @param source - Sanity image reference
 * @param width - Desired width
 * @param height - Desired height (optional)
 * @returns Optimized image URL
 */
export function getImageUrl(
  source: SanityImageSource,
  width: number,
  height?: number
): string {
  let imageBuilder = urlFor(source).width(width).auto('format')
  
  if (height) {
    imageBuilder = imageBuilder.height(height)
  }
  
  return imageBuilder.url()
}