// EMPLACEMENT: /types/sanity.ts

import { PortableTextBlock } from '@portabletext/react'

/**
 * Sanity Types
 * 
 * Define your Sanity document types here.
 * These should match your Sanity schemas.
 */

// Base Sanity Document
export interface SanityDocument {
  _id: string
  _type: string
  _createdAt: string
  _updatedAt: string
  _rev: string
}

// Sanity Image
export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
  caption?: string
}

// Sanity Slug
export interface SanitySlug {
  _type: 'slug'
  current: string
}

// Site Settings
export interface SiteSettings extends SanityDocument {
  _type: 'siteSettings'
  title: string
  description: string
  keywords?: string[]
  ogImage?: SanityImage
  social?: {
    linkedin?: string
    github?: string
    twitter?: string
    medium?: string
  }
}

// Page Document
export interface Page extends SanityDocument {
  _type: 'page'
  title: string
  slug: SanitySlug
  description?: string
  content?: PortableTextBlock[]
  publishedAt?: string
  seo?: {
    metaTitle?: string
    metaDescription?: string
    ogImage?: SanityImage
  }
}

// Author (for blog posts)
export interface Author extends SanityDocument {
  _type: 'author'
  name: string
  slug: SanitySlug
  image?: SanityImage
  bio?: PortableTextBlock[]
}

// Category (for blog posts)
export interface Category extends SanityDocument {
  _type: 'category'
  title: string
  slug: SanitySlug
  description?: string
}

// Post Document (example for blog)
export interface Post extends SanityDocument {
  _type: 'post'
  title: string
  slug: SanitySlug
  excerpt?: string
  mainImage?: SanityImage
  body?: PortableTextBlock[]
  author?: Author
  categories?: Category[]
  publishedAt?: string
}