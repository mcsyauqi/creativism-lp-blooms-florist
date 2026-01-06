import { Instagram, Facebook, Mail, Phone, MapPin, Heart } from 'lucide-react'

const PinterestIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
  </svg>
)

const Footer = () => {
  const shopLinks = [
    { name: 'Best Sellers', href: '#bestsellers' },
    { name: 'Birthday', href: '#categories' },
    { name: 'Romantic', href: '#categories' },
    { name: 'Congratulations', href: '#categories' },
    { name: 'All Occasions', href: '#categories' },
  ]

  const serviceLinks = [
    { name: 'Same Day Delivery', href: '#delivery' },
    { name: 'Custom Arrangements', href: '#custom' },
    { name: 'Subscription', href: '#subscription' },
    { name: 'Corporate & Events', href: '#corporate' },
  ]

  const helpLinks = [
    { name: 'Track Order', href: '#track' },
    { name: 'Delivery Info', href: '#delivery' },
    { name: 'Care Tips', href: '#care' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ]

  const socialLinks = [
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/bloomerie.id' },
    { name: 'Pinterest', icon: PinterestIcon, href: 'https://pinterest.com/bloomerie' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/bloomerie.id' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-rose-deep to-rose-600 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                  <path d="M12 2C9.5 2 7.5 4 7.5 6.5c0 1.5.7 2.8 1.8 3.7-.2.1-.3.3-.3.5 0 .4.3.7.7.7h4.6c.4 0 .7-.3.7-.7 0-.2-.1-.4-.3-.5 1.1-.9 1.8-2.2 1.8-3.7C16.5 4 14.5 2 12 2zM12 21c-1.7 0-3-1.3-3-3v-6h6v6c0 1.7-1.3 3-3 3z"/>
                </svg>
              </div>
              <span className="font-playfair text-xl font-semibold">Bloomerie</span>
            </a>
            <p className="text-gray-400 text-sm italic mb-6">
              Fresh Blooms, Delivered with Love
            </p>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-rose-deep transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Shop</h4>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-rose-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-rose-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Help</h4>
            <ul className="space-y-3">
              {helpLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-rose-400 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/62812BLOOMERIE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-rose-400 transition-colors text-sm"
                >
                  <Phone className="w-5 h-5 text-rose-deep" />
                  <span>0812-BLOOMERIE</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@bloomerie.id"
                  className="flex items-center gap-3 text-gray-400 hover:text-rose-400 transition-colors text-sm"
                >
                  <Mail className="w-5 h-5 text-rose-deep" />
                  <span>hello@bloomerie.id</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/bloomerie.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-rose-400 transition-colors text-sm"
                >
                  <Instagram className="w-5 h-5 text-rose-deep" />
                  <span>@bloomerie.id</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400 text-sm">
                  <MapPin className="w-5 h-5 text-rose-deep flex-shrink-0" />
                  <span>Jakarta, Indonesia</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © 2024 Bloomerie. All rights reserved.
            </p>
            <p className="text-gray-500 text-sm flex items-center gap-1">
              Created with <Heart className="w-4 h-4 text-rose-deep fill-rose-deep" /> by{' '}
              <a
                href="https://creativism.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose-400 hover:text-rose-300 transition-colors"
              >
                Creativism
              </a>
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#privacy" className="text-gray-500 hover:text-rose-400 transition-colors">
                Privacy
              </a>
              <a href="#terms" className="text-gray-500 hover:text-rose-400 transition-colors">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
