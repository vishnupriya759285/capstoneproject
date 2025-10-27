import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  FileText, 
  User, 
  Briefcase,
  PlusCircle,
  Users
} from 'lucide-react';

interface SidebarLink {
  path: string;
  label: string;
  icon: any;
}

interface DashboardSidebarProps {
  type: 'seeker' | 'employer';
}

export default function DashboardSidebar({ type }: DashboardSidebarProps) {
  const location = useLocation();
  
  const seekerLinks: SidebarLink[] = [
    { path: '/seeker/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/jobs', label: 'Search Jobs', icon: Search },
    { path: '/seeker/dashboard', label: 'Applications', icon: FileText },
    { path: '/profile', label: 'Profile', icon: User },
  ];
  
  const employerLinks: SidebarLink[] = [
    { path: '/employer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/employer/post-job', label: 'Post Job', icon: PlusCircle },
    { path: '/employer/dashboard', label: 'Manage Jobs', icon: Briefcase },
    { path: '/employer/applicants', label: 'Applicants', icon: Users },
  ];
  
  const links = type === 'seeker' ? seekerLinks : employerLinks;
  
  return (
    <div className="w-64 bg-white border-r min-h-screen p-4">
      <div className="space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-[#7C3AED] text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
