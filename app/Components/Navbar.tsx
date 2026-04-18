"use client"

import { useState } from "react"
import Container from "./Container"
import Link from "next/link"
import Button from "./Button"
import { Menu, X } from "lucide-react"

const links = [
  { title: "How I Help", href: "#Help" },
  { title: "About", href: "#About" },
  { title: "FAQs", href: "#FAQs" },
  { title: "Contact", href: "#Contact" }
]

const Navbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="w-full bg-nav fixed z-10 top-0">
      <Container>

        <nav className="h-14 lg:h-16 flex items-center justify-between">

          {/* Logo */}
          <Link href="/" className="font-bold text-xl">
            🌿 CalmPath Therapy
          </Link>

          {/* Desktop Links */}
          <ul className="hidden lg:flex items-center gap-6">
            {links.map((item) => (
              <li key={item.title}>
                <Link href={item.href}>{item.title}</Link>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <Button />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden"
            aria-label="Toggle Menu"
          >
            {open ? (
              <X className="size-8" />
            ) : (
              <Menu className="size-8" />
            )}
          </button>

        </nav>

        {/* Mobile Menu */}
        {open && (
          <div className="lg:hidden flex flex-col gap-6 py-6">

            {links.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                {item.title}
              </Link>
            ))}

            <Button />

          </div>
        )}

      </Container>
    </header>
  )
}

export default Navbar