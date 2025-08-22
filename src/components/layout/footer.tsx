import Link from 'next/link';
import { Github, Twitter, Linkedin } from 'lucide-react';
import { Logo } from '@/components/logo';

const socialLinks = [
  { icon: <Github />, href: '#', 'aria-label': 'GitHub' },
  { icon: <Twitter />, href: '#', 'aria-label': 'Twitter' },
  { icon: <Linkedin />, href: '#', 'aria-label': 'LinkedIn' },
];

const footerLinks = [
  { title: 'Tools', href: '/tools' },
  { title: 'About Us', href: '/about' },
  { title: 'Contact', href: '/contact' },
];

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <Logo />
          </div>
          <nav className="flex flex-wrap justify-center gap-4 md:gap-6 mb-6 md:mb-0">
            {footerLinks.map((link) => (
              <Link key={link.title} href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {link.title}
              </Link>
            ))}
          </nav>
          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <a key={index} href={social.href} aria-label={social['aria-label']} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                {social.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CyberSafe Navigator. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
