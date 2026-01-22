"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-[#0a5a5a] to-[#0891b2] backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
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
            <span className="text-lg font-semibold text-white">{siteConfig.name}</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                  item.active
                    ? "bg-primary text-primary-foreground"
                    : "text-white/90 hover:text-white hover:bg-white/10"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <Button 
              asChild
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Link href="#contact">Get In Touch</Link>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col gap-2">
              {siteConfig.navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                    item.active
                      ? "bg-primary text-primary-foreground"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button 
                asChild
                className="mt-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <Link href="#contact">Get In Touch</Link>
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}