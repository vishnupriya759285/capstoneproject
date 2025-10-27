import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  variant?: 'default' | 'transparent';
}

export default function Header({ variant = 'default' }: HeaderProps) {
  return (
    <header 
      className={`border-b ${
        variant === 'transparent' 
          ? 'bg-transparent absolute top-0 left-0 right-0 z-10 border-white/20' 
          : 'bg-white'
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-[#7C3AED] p-2 rounded-lg">
            <Briefcase className={`h-6 w-6 ${variant === 'transparent' ? 'text-white' : 'text-white'}`} />
          </div>
          <span className={`${variant === 'transparent' ? 'text-white' : 'text-gray-900'}`}>JobFinder</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6">
          <Link 
            to="/jobs" 
            className={`${variant === 'transparent' ? 'text-white hover:text-white/80' : 'text-gray-700 hover:text-[#7C3AED]'} transition-colors`}
          >
            Jobs
          </Link>
          <Link 
            to="/jobs" 
            className={`${variant === 'transparent' ? 'text-white hover:text-white/80' : 'text-gray-700 hover:text-[#7C3AED]'} transition-colors`}
          >
            Companies
          </Link>
          <Link to="/login">
            <Button variant={variant === 'transparent' ? 'outline' : 'ghost'} className={variant === 'transparent' ? 'text-white border-white hover:bg-white/10' : ''}>
              Login
            </Button>
          </Link>
          <Link to="/signup">
            <Button className="bg-[#7C3AED] hover:bg-[#7C3AED]/90">
              Sign Up
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
