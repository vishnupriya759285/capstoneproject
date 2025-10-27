import { Link } from 'react-router-dom';
import { Briefcase, Users, UserCheck, Eye, Edit, Trash2 } from 'lucide-react';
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

const postedJobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    datePosted: 'Oct 20, 2025',
    applicants: 47,
    status: 'Active',
    location: 'San Francisco, CA'
  },
  {
    id: 2,
    title: 'Backend Engineer',
    datePosted: 'Oct 18, 2025',
    applicants: 32,
    status: 'Active',
    location: 'New York, NY'
  },
  {
    id: 3,
    title: 'Product Manager',
    datePosted: 'Oct 15, 2025',
    applicants: 28,
    status: 'Active',
    location: 'Remote'
  },
  {
    id: 4,
    title: 'UX Designer',
    datePosted: 'Oct 12, 2025',
    applicants: 41,
    status: 'Closed',
    location: 'Austin, TX'
  },
  {
    id: 5,
    title: 'DevOps Engineer',
    datePosted: 'Oct 10, 2025',
    applicants: 19,
    status: 'Active',
    location: 'Seattle, WA'
  }
];

const recentApplicants = [
  {
    id: 1,
    name: 'Sarah Johnson',
    job: 'Senior Frontend Developer',
    appliedDate: 'Oct 25, 2025',
    experience: '6 years'
  },
  {
    id: 2,
    name: 'Michael Chen',
    job: 'Backend Engineer',
    appliedDate: 'Oct 25, 2025',
    experience: '4 years'
  },
  {
    id: 3,
    name: 'Emily Davis',
    job: 'Product Manager',
    appliedDate: 'Oct 24, 2025',
    experience: '8 years'
  }
];

export default function EmployerDashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <DashboardSidebar type="employer" />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-gray-900 mb-2">Employer Dashboard</h1>
            <p className="text-gray-600">Manage your job postings and candidates</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Jobs Posted"
              value="15"
              icon={Briefcase}
              iconBg="bg-blue-100"
              change="+2 this month"
            />
            <StatsCard
              title="Total Applicants"
              value="167"
              icon={Users}
              iconBg="bg-purple-100"
              change="+12 this week"
            />
            <StatsCard
              title="Shortlisted"
              value="28"
              icon={UserCheck}
              iconBg="bg-green-100"
            />
            <StatsCard
              title="Active Jobs"
              value="11"
              icon={Eye}
              iconBg="bg-yellow-100"
            />
          </div>

          {/* Posted Jobs Table */}
          <Card className="p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-gray-900 mb-1">Posted Jobs</h2>
                <p className="text-gray-600 text-sm">Manage all your job listings</p>
              </div>
              <Link to="/employer/post-job">
                <Button className="bg-[#0A66C2] hover:bg-[#0A66C2]/90">
                  Post New Job
                </Button>
              </Link>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job Title</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Date Posted</TableHead>
                    <TableHead>Applicants</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {postedJobs.map((job) => (
                    <TableRow key={job.id}>
                      <TableCell>
                        <Link to={`/jobs/${job.id}`} className="hover:text-[#0A66C2]">
                          {job.title}
                        </Link>
                      </TableCell>
                      <TableCell className="text-gray-600">{job.location}</TableCell>
                      <TableCell className="text-gray-600">{job.datePosted}</TableCell>
                      <TableCell>
                        <Link to="/employer/applicants" className="text-[#0A66C2] hover:underline">
                          {job.applicants} applicants
                        </Link>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          variant={job.status === 'Active' ? 'default' : 'secondary'}
                          className={job.status === 'Active' ? 'bg-green-100 text-green-800' : ''}
                        >
                          {job.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Recent Applicants */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-gray-900 mb-1">Recent Applicants</h2>
                <p className="text-gray-600 text-sm">Latest candidates who applied</p>
              </div>
              <Link to="/employer/applicants">
                <Button variant="outline">
                  View All
                </Button>
              </Link>
            </div>

            <div className="space-y-4">
              {recentApplicants.map((applicant) => (
                <div key={applicant.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <span className="text-white">{applicant.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <h4 className="text-gray-900">{applicant.name}</h4>
                      <p className="text-sm text-gray-600">{applicant.job}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{applicant.appliedDate}</p>
                      <p className="text-sm text-gray-500">{applicant.experience} experience</p>
                    </div>
                    <Button variant="outline" size="sm">
                      View Profile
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
