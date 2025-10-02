"use client"

import { Compass, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  
  const navItems = [
    { name: "The Expedition", href: "/" },
    { name: "Safety", href: "/safety" },
    { name: "Gallery", href: "/gallery" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <>
      <nav className="relative z-10 flex items-center justify-between p-4 md:p-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 px-3 md:px-4 py-2 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full hover:bg-black/50 transition-colors">
          <Compass className="w-4 md:w-5 h-4 md:h-5" />
          <span className="font-medium text-sm md:text-base text-balance">Son Doong Expeditions</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`px-4 py-2 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full hover:bg-black/50 transition-colors ${
                pathname === item.href ? 'bg-white/10' : ''
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className={`px-4 py-2 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full hover:bg-black/50 transition-colors ${
              pathname === '/login' ? 'bg-white/10' : ''
            }`}
          >
            Login
          </Link>
          <Button asChild className="bg-white text-black hover:bg-white/90 rounded-full px-6">
            <Link href="/book">Book Now</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center justify-center w-10 h-10 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full hover:bg-black/50 transition-colors"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-0 left-0 right-0 z-20 bg-black/90 backdrop-blur-xl">
          <div className="p-4 pt-20">
            <div className="space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full hover:bg-black/50 transition-colors text-center ${
                    pathname === item.href ? 'bg-white/10' : ''
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 space-y-3">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 bg-black/40 ring-1 ring-white/20 backdrop-blur rounded-full hover:bg-black/50 transition-colors text-center ${
                    pathname === '/login' ? 'bg-white/10' : ''
                  }`}
                >
                  Login
                </Link>
                <Link
                  href="/book"
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 bg-white text-black hover:bg-white/90 rounded-full transition-colors text-center font-semibold"
                >
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
