import { Link } from 'react-router-dom';
import { Briefcase, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-[#7C3AED] p-2 rounded-lg">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="text-white">JobFinder</span>
            </div>
            <p className="text-sm">
              Find your dream job or discover the perfect candidate for your company.
            </p>
          </div>
          
          <div>
            <h4 className="text-white mb-4">For Job Seekers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/jobs" className="hover:text-white transition-colors">Browse Jobs</Link></li>
              <li><Link to="/jobs" className="hover:text-white transition-colors">Companies</Link></li>
              <li><Link to="/seeker/dashboard" className="hover:text-white transition-colors">My Applications</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white mb-4">For Employers</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/employer/post-job" className="hover:text-white transition-colors">Post a Job</Link></li>
              <li><Link to="/employer/dashboard" className="hover:text-white transition-colors">Manage Jobs</Link></li>
              <li><Link to="/employer/applicants" className="hover:text-white transition-colors">Browse Candidates</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 JobFinder. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
