
import { Youtube, Instagram, Twitter, Mail } from 'lucide-react';
import Link from 'next/link';

const socialLinks = [
  { name: 'YouTube', icon: Youtube, href: 'https://youtube.com', color: 'hover:text-red-600' },
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com', color: 'hover:text-pink-600' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com', color: 'hover:text-blue-400' },
  { name: 'Email', icon: Mail, href: 'mailto:contact@example.com', color: 'hover:text-gray-400' },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-6 ${className}`}>
      {socialLinks.map((social) => (
        <Link 
          key={social.name} 
          href={social.href} 
          target="_blank" 
          rel="noopener noreferrer"
          className={`transition-colors duration-300 ${social.color}`}
        >
          <social.icon size={24} />
          <span className="sr-only">{social.name}</span>
        </Link>
      ))}
    </div>
  );
}
