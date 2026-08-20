import { useState } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from "../../../components/ui/Container";
import Button from "../../../components/ui/Button";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ['Product', 'Features', 'Solutions', 'Pricing', 'Resources'];

  return (
    <nav className="fixed top-0 w-full bg-slate-900/85 backdrop-blur-xl z-50 border-b border-white/10 shadow-lg shadow-slate-900/20">
      <Container className="py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500">
              <Mail className="h-4 w-4 text-white" />
            </div>
            <span className="text-xl font-bold text-white">MailFlow</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a key={item} href="#" className="text-slate-300 hover:text-white text-sm font-medium transition">
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/signin">
              <Button variant="ghost" size="sm" className="!text-slate-200 hover:!text-white hover:!bg-white/10">
                Log in
              </Button>
            </Link>
            <Link to="/signup">
              <Button size="sm" className="!bg-blue-500 hover:!bg-blue-400 !shadow-lg !shadow-blue-500/30">
                Get Started
              </Button>
            </Link>
          </div>

          <button 
            className="md:hidden" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6 text-white" /> : <Menu className="h-6 w-6 text-white" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pt-4 pb-3 space-y-3 border-t border-white/10 mt-4">
            {navItems.map((item) => (
              <a key={item} href="#" className="block text-slate-300 hover:text-white font-medium">{item}</a>
            ))}
            <div className="pt-3 flex flex-col space-y-2">
              <Link to="/signin">
                <Button variant="ghost" size="sm" className="justify-center !text-slate-200 hover:!text-white hover:!bg-white/10">
                  Log in
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="sm" className="justify-center !bg-blue-500 hover:!bg-blue-400">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </Container>
    </nav>
  );
}

export default Navbar;