import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, FileText, Clock, CheckCircle, XCircle } from 'lucide-react';
import Header from '../components/Header';
import DashboardSidebar from '../components/DashboardSidebar';
import StatsCard from '../components/StatsCard';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

const applications = [
  {
    id: 1,
    jobTitle: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    appliedDate: 'Oct 20, 2025',
    status: 'Pending',
    location: 'San Francisco, CA'
  },
  {
    id: 2,
    jobTitle: 'React Developer',
    company: 'WebCo',
    appliedDate: 'Oct 18, 2025',
    status: 'Interview',
    location: 'Remote'
  },
  {
    id: 3,
    jobTitle: 'Frontend Engineer',
    company: 'StartupXYZ',
    appliedDate: 'Oct 15, 2025',
    status: 'Accepted',
    location: 'New York, NY'
  },
  {
    id: 4,
    jobTitle: 'UI Developer',
    company: 'DesignTech',
    appliedDate: 'Oct 12, 2025',
    status: 'Rejected',
    location: 'Austin, TX'
  },
  {
    id: 5,
    jobTitle: 'Full Stack Developer',
    company: 'CloudSolutions',
    appliedDate: 'Oct 10, 2025',
    status: 'Pending',
    location: 'Seattle, WA'
  }
];

const getStatusBadge = (status: string) => {
  const variants: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline', className: string }> = {
    Pending: { variant: 'secondary', className: 'bg-yellow-100 text-yellow-800 border-yellow-200' },
    Interview: { variant: 'default', className: 'bg-blue-100 text-blue-800 border-blue-200' },
    Accepted: { variant: 'default', className: 'bg-green-100 text-green-800 border-green-200' },
    Rejected: { variant: 'destructive', className: 'bg-red-100 text-red-800 border-red-200' }
  };
  
  return (
    <Badge variant="outline" className={variants[status]?.className || ''}>
      {status}
    </Badge>
  );
};

export default function SeekerDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <DashboardSidebar type="seeker" />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-gray-900 mb-2">Welcome back, John!</h1>
            <p className="text-gray-600">Here's what's happening with your job search</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Applications"
              value="24"
              icon={FileText}
              iconBg="bg-blue-100"
              change="+3 this week"
            />
            <StatsCard
              title="Interviews Scheduled"
              value="5"
              icon={Clock}
              iconBg="bg-purple-100"
            />
            <StatsCard
              title="Pending Reviews"
              value="12"
              icon={Briefcase}
              iconBg="bg-yellow-100"
            />
            <StatsCard
              title="Offers Received"
              value="2"
              icon={CheckCircle}
              iconBg="bg-green-100"
            />
          </div>

          {/* Applications Table */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-gray-900 mb-1">My Applications</h2>
                <p className="text-gray-600 text-sm">Track all your job applications</p>
              </div>
              <Link to="/jobs">
                <Button className="bg-[#0A66C2] hover:bg-[#0A66C2]/90">
                  Browse Jobs
                </Button>
              </Link>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job Title</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Applied Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.map((app) => (
                    <TableRow key={app.id}>
                      <TableCell>
                        <Link to={`/jobs/${app.id}`} className="hover:text-[#0A66C2]">
                          {app.jobTitle}
                        </Link>
                      </TableCell>
                      <TableCell>{app.company}</TableCell>
                      <TableCell className="text-gray-600">{app.location}</TableCell>
                      <TableCell className="text-gray-600">{app.appliedDate}</TableCell>
                      <TableCell>{getStatusBadge(app.status)}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Recommended Jobs */}
          <Card className="p-6 mt-6">
            <h2 className="text-gray-900 mb-4">Recommended for You</h2>
            <div className="space-y-4">
              {[
                { title: 'Senior React Developer', company: 'InnovateLabs', match: '95%' },
                { title: 'Frontend Architect', company: 'TechFlow', match: '88%' },
                { title: 'Lead UI Engineer', company: 'DesignPro', match: '85%' }
              ].map((job, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-gray-900">{job.title}</h4>
                      <p className="text-sm text-gray-600">{job.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      {job.match} Match
                    </Badge>
                    <Button className="bg-[#0A66C2] hover:bg-[#0A66C2]/90">
                      Apply
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}
