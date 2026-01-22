/**
 * Site Configuration
 * 
 * This file contains all the site-wide configuration.
 * Replace these values with your project's information.
 */

export const siteConfig = {
    // Basic site info
    name: "Your Site Name",
    description: "Your site description here",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://yoursite.com",
    ogImage: "/og-image.jpg",
    
    // Creator/Author info
    creator: {
      name: "Your Name",
      role: "Your Role",
    },
  
    // Contact information
    contact: {
      email: "contact@yoursite.com",
      phone: "+1 (555) 000-0000",
      location: "Your Location",
    },
  
    // Social media links
    social: {
      linkedin: "https://linkedin.com/in/yourprofile",
      github: "https://github.com/yourprofile",
      twitter: "https://twitter.com/yourprofile",
      medium: "https://medium.com/@yourprofile",
    },
  
    // Navigation items
    navItems: [
      { name: "Home", href: "/", active: true },
      { name: "About", href: "/about", active: false },
      // Add more navigation items as needed
    ],
  
    // Footer
    footer: {
      description: "Your site footer description.",
      quickLinks: [
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
      ],
      copyright: `${new Date().getFullYear()} Your Site Name. All rights reserved.`,
      poweredBy: "Next.js",
    },
  } as const
  
  export type SiteConfig = typeof siteConfig