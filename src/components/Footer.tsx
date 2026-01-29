import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 bg-surface border-t border-white/5">
      <div className="container mx-auto px-6 text-center">
        <div className="flex items-center justify-center gap-2 text-text-muted text-sm">
          <span>© {new Date().getFullYear()} Muthupandi M. Crafted with</span>
          <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" />
          <span>and lots of coffee.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;