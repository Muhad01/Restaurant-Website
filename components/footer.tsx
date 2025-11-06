"use client"

import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Footer() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <footer className="w-full border-t bg-muted/30">
      <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                G
              </div>
              <span className="font-bold text-xl">Gourmet</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Delicious food delivered to your door. Enjoy our wide selection of gourmet meals prepared by expert chefs.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <motion.h3 variants={item} className="text-lg font-semibold mb-4">
              Quick Links
            </motion.h3>
            <motion.ul variants={container} className="space-y-2 text-sm">
              <motion.li variants={item}>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </motion.li>
              <motion.li variants={item}>
                <Link href="/menu" className="text-muted-foreground hover:text-primary transition-colors">
                  Menu
                </Link>
              </motion.li>
              <motion.li variants={item}>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </motion.li>
              <motion.li variants={item}>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <motion.h3 variants={item} className="text-lg font-semibold mb-4">
              Customer Service
            </motion.h3>
            <motion.ul variants={container} className="space-y-2 text-sm">
              <motion.li variants={item}>
                <Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">
                  FAQ
                </Link>
              </motion.li>
              <motion.li variants={item}>
                <Link href="/delivery" className="text-muted-foreground hover:text-primary transition-colors">
                  Delivery Information
                </Link>
              </motion.li>
              <motion.li variants={item}>
                <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms & Conditions
                </Link>
              </motion.li>
              <motion.li variants={item}>
                <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <motion.h3 variants={item} className="text-lg font-semibold mb-4">
              Contact Us
            </motion.h3>
            <motion.address variants={container} className="not-italic text-sm text-muted-foreground space-y-3">
              <motion.div variants={item} className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 text-primary shrink-0" />
                <p>
                  123 Restaurant Street
                  <br />
                  Foodville, FD 12345
                </p>
              </motion.div>
              <motion.div variants={item} className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-primary shrink-0" />
                <p>info@gourmet.com</p>
              </motion.div>
              <motion.div variants={item} className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-primary shrink-0" />
                <p>(123) 456-7890</p>
              </motion.div>
            </motion.address>

            <motion.div variants={item} className="mt-6">
              <h4 className="text-sm font-medium mb-2">Subscribe to our newsletter</h4>
              <div className="flex gap-2">
                <Input placeholder="Your email" className="bg-background" />
                <Button>Subscribe</Button>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground"
        >
          <p>&copy; {new Date().getFullYear()} Gourmet Restaurant. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}

