import { Phone, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NavLink } from "@/components/NavLink";

const Header = () => {
  const handleNavClick = (to: string) => {
    if (to === "/") {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/#about", label: "About" },
    { to: "/#products", label: "Products" },
    { to: "/#why-choose-us", label: "Why Choose Us" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <NavLink 
            to="/" 
            className="flex items-center space-x-2"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="font-display text-xl font-bold text-primary-foreground">TT</span>
            </div>
            <span className="hidden font-display text-xl font-bold text-primary sm:inline-block">
              Top Tank
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                activeClassName="text-primary"
                onClick={() => handleNavClick(link.to)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Phone Number - Always Visible */}
          <a
            href="tel:+254739588226"
            className="flex items-center space-x-2 rounded-lg bg-accent px-3 py-2 text-accent-foreground transition-all hover:bg-accent/90 hover:shadow-glow md:px-4"
          >
            <Phone className="h-4 w-4" />
            <span className="text-sm font-semibold">+254 739 588 226</span>
          </a>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <nav className="flex flex-col space-y-4 pt-8">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className="text-base font-medium text-foreground transition-colors hover:text-primary"
                    activeClassName="text-primary"
                    onClick={() => handleNavClick(link.to)}
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
