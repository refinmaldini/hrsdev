import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/', isRoute: true },
    { name: 'About', href: '/about-us', isRoute: true },
    { name: 'Programs', href: '/programs', isRoute: true },
    { name: 'Contact', href: '/contact', isRoute: true },
  ];

  return (
    <nav
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'top-0 bg-card/95 backdrop-blur-md shadow-soft border-b border-border'
          : 'top-10 bg-transparent'
      }`}
    >
      <div className="container-wide">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <img
              src="https://hrsdevelopment.com/wp-content/uploads/2025/01/logo-HRS-Strok-Putih-300x290.png"
              alt="HRS Development Logo"
              className={`h-12 w-auto transition-all duration-300 ${
                isScrolled ? 'brightness-0' : ''
              }`}
            />
            <span
              className={`font-heading font-bold text-xl transition-colors duration-300 ${
                isScrolled ? 'text-foreground' : 'text-primary-foreground'
              }`}
            >
              HRS Development
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isRoute ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`font-medium transition-colors duration-300 hover:text-accent ${
                    isScrolled ? 'text-foreground' : 'text-primary-foreground'
                  } ${location.pathname === link.href ? 'text-accent' : ''}`}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className={`font-medium transition-colors duration-300 hover:text-accent ${
                    isScrolled ? 'text-foreground' : 'text-primary-foreground'
                  }`}
                >
                  {link.name}
                </a>
              )
            ))}
            <Button variant="accent" size="lg" asChild>
              <a href="/#programs">Get Started</a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-foreground' : 'text-primary-foreground'} size={24} />
            ) : (
              <Menu className={isScrolled ? 'text-foreground' : 'text-primary-foreground'} size={24} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-card border-t border-border animate-slide-up">
            <div className="py-4 space-y-2">
              {navLinks.map((link) => (
                link.isRoute ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`block px-4 py-3 font-medium text-foreground hover:bg-muted hover:text-accent transition-colors ${
                      location.pathname === link.href ? 'text-accent bg-muted' : ''
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-3 font-medium text-foreground hover:bg-muted hover:text-accent transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                )
              ))}
              <div className="px-4 pt-2">
                <Button variant="accent" className="w-full" asChild>
                  <a href="/#programs" onClick={() => setIsMobileMenuOpen(false)}>Get Started</a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
