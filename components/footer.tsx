import type React from "react"
import Link from "next/link"
import Image from "next/image"
import { Instagram, Twitter, Youtube, Facebook, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Footer() {
  // Replace new Date() with a static value for server-side rendering
  const currentYear = 2025;

  return (
    <footer className="bg-black py-16 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <div className="relative h-12 w-40 mb-6">
              <Image src="/images/eight8-logo.png" alt="Eight8 Films Logo" fill className="object-contain" />
            </div>
            <p className="text-gray-400 mb-6">
              Premium video production services for brands, events, and creative projects. Transforming visions into
              compelling visual stories since 2015.
            </p>
            <div className="flex space-x-4">
              <SocialLink href="https://instagram.com" icon={<Instagram size={20} />} label="Instagram" />
              <SocialLink href="https://twitter.com" icon={<Twitter size={20} />} label="Twitter" />
              <SocialLink href="https://youtube.com" icon={<Youtube size={20} />} label="YouTube" />
              <SocialLink href="https://facebook.com" icon={<Facebook size={20} />} label="Facebook" />
              <SocialLink href="https://linkedin.com" icon={<Linkedin size={20} />} label="LinkedIn" />
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <FooterLink href="/about" label="About Us" />
              <FooterLink href="/services" label="Services" />
              <FooterLink href="/work" label="Our Work" />
              <FooterLink href="/blog" label="Blog" />
              <FooterLink href="/contact" label="Contact" />
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-4">
              <FooterLink href="/services/commercial" label="Commercial Production" />
              <FooterLink href="/services/corporate" label="Corporate Videos" />
              <FooterLink href="/services/events" label="Event Coverage" />
              <FooterLink href="/services/documentary" label="Documentary" />
              <FooterLink href="/services/aerial" label="Aerial Cinematography" />
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-lg font-semibold mb-6">Subscribe to Our Newsletter</h3>
            <p className="text-gray-400 mb-4">Stay updated with our latest projects and industry insights.</p>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                type="email"
                placeholder="Your email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-500"
              />
              <Button className="bg-amber-500 hover:bg-amber-600 text-black">Subscribe</Button>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <MapPin size={20} className="text-amber-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-400">
                    123 Creative Studio St.
                    <br />
                    Los Angeles, CA 90210
                    <br />
                    United States
                  </span>
                </li>
                <li className="flex items-center">
                  <Phone size={20} className="text-amber-500 mr-3 flex-shrink-0" />
                  <a href="tel:+1234567890" className="text-gray-400 hover:text-white transition-colors">
                    +1 (234) 567-890
                  </a>
                </li>
                <li className="flex items-center">
                  <Mail size={20} className="text-amber-500 mr-3 flex-shrink-0" />
                  <a href="mailto:info@eight8films.com" className="text-gray-400 hover:text-white transition-colors">
                    info@eight8films.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">© {currentYear} Eight8 Films. All rights reserved.</p>
          <div className="flex space-x-6 text-sm">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/sitemap" className="text-gray-400 hover:text-white transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link href={href} className="text-gray-400 hover:text-white transition-colors hover-underline">
        {label}
      </Link>
    </li>
  )
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-colors"
      aria-label={label}
    >
      {icon}
    </a>
  )
}
