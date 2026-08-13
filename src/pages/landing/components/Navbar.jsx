import { useState } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import Container from "../../../components/ui/Container";
import Button from "../../../components/ui/Button";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ['Product', 'Features', 'Solutions', 'Pricing', 'Resources'];

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <Container className="py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Mail className="h-6 w-6 text-indigo-600" />
            <span className="text-xl font-bold text-gray-900">MailFlow</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a key={item} href="#" className="text-gray-600 hover:text-gray-900 text-sm font-medium transition">
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm">Log in</Button>
            <Button size="sm">Get Started</Button>
          </div>

          <button 
            className="md:hidden" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6 text-gray-700" /> : <Menu className="h-6 w-6 text-gray-700" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pt-4 pb-3 space-y-3 border-t border-gray-100 mt-4">
            {navItems.map((item) => (
              <a key={item} href="#" className="block text-gray-700 hover:text-indigo-600 font-medium">{item}</a>
            ))}
            <div className="pt-3 flex flex-col space-y-2">
              <Button variant="ghost" size="sm" className="justify-center">Log in</Button>
              <Button size="sm" className="justify-center">Get Started</Button>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}

export default Navbar;