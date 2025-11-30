import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from "lucide-react";
import { NavLink } from "@/components/NavLink";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="font-display text-xl font-bold text-primary-foreground">TT</span>
              </div>
              <span className="font-display text-xl font-bold text-primary">Top Tank</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Kenya's trusted provider of premium water storage solutions for over a decade.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <NavLink to="/" className="text-sm text-muted-foreground hover:text-primary">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/#about" className="text-sm text-muted-foreground hover:text-primary">
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/#products" className="text-sm text-muted-foreground hover:text-primary">
                  Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/#why-choose-us" className="text-sm text-muted-foreground hover:text-primary">
                  Why Choose Us
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <a href="tel:+254739588226" className="text-sm text-muted-foreground hover:text-primary">
                  +254 739 588 226
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <a href="mailto:info@toptank.co.ke" className="text-sm text-muted-foreground hover:text-primary">
                  info@toptank.co.ke
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="mt-1 h-4 w-4 flex-shrink-0 text-primary" />
                <span className="text-sm text-muted-foreground">
                  Nairobi, Kenya
                </span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-all hover:scale-110 hover:shadow-elegant"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-all hover:scale-110 hover:shadow-elegant"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-all hover:scale-110 hover:shadow-elegant"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Top Tank Kenya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
