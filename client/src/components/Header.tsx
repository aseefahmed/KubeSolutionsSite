import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { MegaMenu } from "./MegaMenu";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/button";

export function Header() {
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="/" data-testid="link-logo">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">C</span>
              </div>
              <span className="font-bold text-xl text-foreground">CloudScale</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="relative">
              <button
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
                className="flex items-center gap-1 text-foreground hover:text-primary transition-colors font-medium"
                data-testid="button-products"
              >
                Products
                <ChevronDown className="w-4 h-4" />
              </button>
              <div
                onMouseEnter={() => setMegaMenuOpen(true)}
                onMouseLeave={() => setMegaMenuOpen(false)}
              >
                <MegaMenu isOpen={megaMenuOpen} onClose={() => setMegaMenuOpen(false)} />
              </div>
            </div>
            <a href="#solutions" className="text-foreground hover:text-primary transition-colors font-medium cursor-pointer" data-testid="link-solutions">
              Solutions
            </a>
            <a href="#services" className="text-foreground hover:text-primary transition-colors font-medium cursor-pointer" data-testid="link-services">
              Services
            </a>
            <a href="#resources" className="text-foreground hover:text-primary transition-colors font-medium cursor-pointer" data-testid="link-resources">
              Resources
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <a href="#contact" data-testid="link-contact-header">
              <Button variant="ghost" data-testid="button-contact-header">
                Contact
              </Button>
            </a>
            <a href="#contact" data-testid="link-get-started-header">
              <Button data-testid="button-get-started-header">
                Get Started
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-border py-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-4">
              <a href="#solutions" className="text-foreground hover:text-primary transition-colors font-medium block py-2" data-testid="link-mobile-solutions" onClick={() => setMobileMenuOpen(false)}>
                Solutions
              </a>
              <a href="#services" className="text-foreground hover:text-primary transition-colors font-medium block py-2" data-testid="link-mobile-services" onClick={() => setMobileMenuOpen(false)}>
                Services
              </a>
              <a href="#resources" className="text-foreground hover:text-primary transition-colors font-medium block py-2" data-testid="link-mobile-resources" onClick={() => setMobileMenuOpen(false)}>
                Resources
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors font-medium block py-2" data-testid="link-mobile-contact" onClick={() => setMobileMenuOpen(false)}>
                Contact
              </a>
              <div className="pt-4 border-t border-border">
                <a href="#contact" data-testid="link-mobile-get-started-cta">
                  <Button className="w-full" data-testid="button-mobile-get-started" onClick={() => setMobileMenuOpen(false)}>
                    Get Started
                  </Button>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
