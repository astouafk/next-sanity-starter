import Link from "next/link"
import { Linkedin, Github, Twitter } from "lucide-react"
import { siteConfig } from "@/config/site"

function MediumIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
    </svg>
  )
}

const socialLinks = [
  { name: "LinkedIn", icon: Linkedin, href: siteConfig.social.linkedin },
  { name: "GitHub", icon: Github, href: siteConfig.social.github },
  { name: "X", icon: Twitter, href: siteConfig.social.twitter },
  { name: "Medium", icon: MediumIcon, href: siteConfig.social.medium },
]

export function Footer() {
  return (
    <footer className="bg-[#0d0d14] text-white relative">
      {/* Top gradient bar */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-[#0ea5e9] to-[#22d3ee]" />
      <div className="absolute top-0 right-20 h-32 w-32 rounded-full border-2 border-white/10 -translate-y-1/2" />
      
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-20 pt-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center">
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  className="h-8 w-8"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M20 4L6 12V28L20 36L34 28V12L20 4Z"
                    fill="#0ea5e9"
                    stroke="#0284c7"
                    strokeWidth="2"
                  />
                  <path
                    d="M20 4L20 20L6 12L20 4Z"
                    fill="#38bdf8"
                  />
                  <path
                    d="M20 20L34 12L20 4V20Z"
                    fill="#0284c7"
                  />
                  <path
                    d="M20 20V36L6 28V12L20 20Z"
                    fill="#0ea5e9"
                  />
                </svg>
              </div>
              <span className="text-lg font-semibold">{siteConfig.name}</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              {siteConfig.footer.description}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    aria-label={social.name}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-6">
              Quick Links
            </h3>
            <nav className="space-y-3">
              {siteConfig.footer.quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-white/70 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50 mb-6">
              Contact Info
            </h3>
            <div className="space-y-3 text-white/70">
              <p>{siteConfig.contact.email}</p>
              <p>{siteConfig.contact.phone}</p>
              <p>{siteConfig.contact.location}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            {siteConfig.footer.copyright}
          </p>
          <p className="text-white/50 text-sm">
            Powered by <span className="text-white/70">{siteConfig.footer.poweredBy}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}