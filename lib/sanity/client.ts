// EMPLACEMENT: /lib/sanity/client.ts

import { createClient } from 'next-sanity'

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-01-22'

// Client for fetching data (read-only)
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Set to false if statically generating pages, using ISR or tag-based revalidation
})

// Client for fetching data in Server Components
export const serverClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Server-side always fresh data
  token: process.env.SANITY_API_TOKEN, // Optional: for authenticated requests
})