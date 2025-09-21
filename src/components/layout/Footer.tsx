"use client";

import React from "react";
import { Instagram, Facebook, MessageCircle, Heart } from "lucide-react";

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}

const FooterLink: React.FC<FooterLinkProps> = ({ href, children, external = false }) => {
  return (
    <a
      href={href}
      target={external ? "_blank" : "_self"}
      rel={external ? "noopener noreferrer" : undefined}
      className="text-gray-300 hover:text-blue-400 transition-colors duration-300 cursor-pointer"
    >
      {children}
    </a>
  );
};

interface SocialIconProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  gradient: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ href, icon, label, gradient }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-3 rounded-full bg-gradient-to-r ${gradient} text-white hover:shadow-lg transition-all duration-300 hover:scale-110 cursor-pointer group`}
      aria-label={label}
    >
      {icon}
    </a>
  );
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Activities", href: "#activities" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" }
  ];

  const socialLinks = [
    {
      label: "Instagram",
      href: "https://instagram.com/playpath",
      icon: <Instagram className="w-5 h-5" />,
      gradient: "from-pink-500 to-purple-600"
    },
    {
      label: "Facebook",
      href: "https://facebook.com/playpath",
      icon: <Facebook className="w-5 h-5" />,
      gradient: "from-blue-600 to-blue-700"
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/919876543210",
      icon: <MessageCircle className="w-5 h-5" />,
      gradient: "from-green-500 to-green-600"
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-400 rounded-full blur-xl"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-purple-400 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-1/3 w-24 h-24 bg-pink-400 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-18 h-18 bg-green-400 rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                PlayPath
              </h3>
              <p className="text-gray-300 mt-2 text-lg">
                Helping children discover their passion through engaging activities
              </p>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md">
              We believe every child has unique talents waiting to be discovered. 
              Through expert coaching and fun activities, we help kids build confidence, 
              learn new skills, and find their true passion.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <FooterLink href={link.href}>
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-xl font-semibold mb-6 text-white">Connect With Us</h4>
            <div className="flex gap-4 mb-6">
              {socialLinks.map((social, index) => (
                <SocialIcon
                  key={index}
                  href={social.href}
                  icon={social.icon}
                  label={social.label}
                  gradient={social.gradient}
                />
              ))}
            </div>
            <p className="text-gray-400 text-sm">
              Follow us for updates, tips, and inspiring stories from our PlayPath community!
            </p>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-gray-400/30 pt-12 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-2xl font-bold mb-4">Stay Updated</h4>
            <p className="text-gray-400 mb-6">
              Get the latest updates on new activities, special offers, and parenting tips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 backdrop-blur-sm"
              />
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-400/30 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-gray-400">
              <span>© {currentYear} PlayPath. All rights reserved.</span>
            </div>
            
            <div className="flex items-center gap-6">
              <FooterLink href="/privacy">Privacy Policy</FooterLink>
              <FooterLink href="/terms">Terms of Service</FooterLink>
              <FooterLink href="/support">Support</FooterLink>
            </div>
            
            <div className="flex items-center gap-2 text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>in India</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
