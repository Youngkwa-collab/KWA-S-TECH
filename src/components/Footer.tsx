import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, MessageCircle, Send } from 'lucide-react';
import { Zap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary/50 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-primary">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tighter text-white">
                KWA'S <span className="text-accent">TECH</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              Retailer of high-end consumer electronics. We bring the future of technology 
              to South Africa with quality, speed, and trust.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Instagram, Twitter, MessageCircle].map((Icon, i) => (
                <button 
                  key={i}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display font-bold text-lg text-white">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-text-muted text-sm">
              {['Home', 'Shop All', 'Hot Deals', 'About Us', 'Contact Us'].map((link) => (
                <li key={link}>
                  <Link to={`/${link.toLowerCase().replace(' ', '-')}`} className="hover:text-accent transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display font-bold text-lg text-white">Categories</h4>
            <ul className="flex flex-col gap-3 text-text-muted text-sm">
              {['Smartphones', 'Earbuds & Audio', 'Smartwatches', 'Laptops & Tablets', 'Accessories'].map((link) => (
                <li key={link}>
                  <Link to="/shop" className="hover:text-accent transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            <h4 className="font-display font-bold text-lg text-white">Get in Touch</h4>
            <ul className="flex flex-col gap-4 text-text-muted text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span>Shop 4, Tech Park Mall, Sandton, Johannesburg, 2196</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+27 10 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>hello@kwastech.co.za</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-surface/30 rounded-3xl p-8 border border-white/5 mb-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="font-display font-bold text-2xl mb-2">Stay Ahead of the Curve</h3>
            <p className="text-text-muted text-sm">Get exclusive deals and tech news straight to your inbox.</p>
          </div>
          <div className="flex w-full md:w-auto relative">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="bg-primary/50 border border-white/10 rounded-full px-6 py-4 w-full md:w-80 focus:outline-none focus:border-accent/50 text-sm"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-accent text-primary px-6 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-text-muted text-xs">
            © {currentYear} Kwa's Tech. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simple representation of payment icons */}
            <div className="flex gap-2">
              <div className="w-8 h-5 bg-white rounded flex items-center justify-center font-bold text-[8px] text-[#1434CB]">VISA</div>
              <div className="w-8 h-5 bg-white rounded flex items-center justify-center font-bold text-[8px] text-[#EB001B]">MC</div>
              <div className="w-8 h-5 bg-white rounded flex items-center justify-center font-bold text-[10px] text-primary">Snap</div>
              <div className="w-8 h-5 bg-white rounded flex items-center justify-center font-bold text-[10px] text-primary">EFT</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
