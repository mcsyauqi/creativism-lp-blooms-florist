import { useState } from 'react'
import { Menu, X, ShoppingBag, Phone, Search } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Shop', href: '#categories' },
    { name: 'Best Sellers', href: '#bestsellers' },
    { name: 'Delivery', href: '#delivery' },
    { name: 'Custom', href: '#custom' },
    { name: 'Subscription', href: '#subscription' },
    { name: 'Corporate', href: '#corporate' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-rose-deep to-rose-600 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                <path d="M12 2C9.5 2 7.5 4 7.5 6.5c0 1.5.7 2.8 1.8 3.7-.2.1-.3.3-.3.5 0 .4.3.7.7.7h4.6c.4 0 .7-.3.7-.7 0-.2-.1-.4-.3-.5 1.1-.9 1.8-2.2 1.8-3.7C16.5 4 14.5 2 12 2zM12 21c-1.7 0-3-1.3-3-3v-6h6v6c0 1.7-1.3 3-3 3z"/>
              </svg>
            </div>
            <span className="font-playfair text-2xl font-semibold text-gray-900">Bloomerie</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-rose-deep transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="p-2 hover:bg-rose-50 rounded-full transition-colors">
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            <a
              href="https://wa.me/62812BLOOMERIE"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-rose-deep hover:text-rose-800 font-medium"
            >
              <Phone className="w-5 h-5" />
              <span>0812-BLOOMERIE</span>
            </a>
            <button className="relative p-2 bg-rose-deep text-white rounded-full hover:bg-rose-800 transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gold text-white text-xs rounded-full flex items-center justify-center font-bold">
                0
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-2 text-gray-700 hover:text-rose-deep transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <hr className="my-4" />
            <a
              href="https://wa.me/62812BLOOMERIE"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-rose-deep font-medium py-2"
            >
              <Phone className="w-5 h-5" />
              <span>0812-BLOOMERIE</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
