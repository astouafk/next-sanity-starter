// EMPLACEMENT: /lib/sanity/queries.ts

import { groq } from 'next-sanity'

/**
 * GROQ Queries
 * 
 * These are reusable GROQ queries for fetching data from Sanity.
 * Add your custom queries here as your project grows.
 */

// Site Settings Query
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    _id,
    title,
    description,
    keywords,
    ogImage,
    social {
      linkedin,
      github,
      twitter,
      medium
    }
  }
`

// Single Page Query (by slug)
export const pageQuery = groq`
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    content,
    seo {
      metaTitle,
      metaDescription,
      ogImage
    }
  }
`

// All Pages Query
export const allPagesQuery = groq`
  *[_type == "page"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    description,
    publishedAt
  }
`

// Example: Posts Query (if you add blog functionality)
export const allPostsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    publishedAt,
    author->{
      name,
      image
    },
    mainImage,
    categories[]->{
      title,
      slug
    }
  }
`

// Example: Single Post Query
export const postQuery = groq`
  *[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    publishedAt,
    author->{
      name,
      image,
      bio
    },
    mainImage,
    body,
    categories[]->{
      title,
      slug
    }
  }
`