import { useState } from 'react';
import { Search, Download, Filter, Mail, Phone, MapPin } from 'lucide-react';
import Header from '../components/Header';
import DashboardSidebar from '../components/DashboardSidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

const applicants = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 123-4567',
    job: 'Senior Frontend Developer',
    experience: '6 years',
    location: 'San Francisco, CA',
    appliedDate: 'Oct 25, 2025',
    status: 'Shortlisted',
    resumeUrl: '#'
  },
  {
    id: 2,
    name: 'Michael Chen',
    email: 'michael.c@email.com',
    phone: '+1 (555) 234-5678',
    job: 'Backend Engineer',
    experience: '4 years',
    location: 'New York, NY',
    appliedDate: 'Oct 25, 2025',
    status: 'Under Review',
    resumeUrl: '#'
  },
  {
    id: 3,
    name: 'Emily Davis',
    email: 'emily.d@email.com',
    phone: '+1 (555) 345-6789',
    job: 'Product Manager',
    experience: '8 years',
    location: 'Austin, TX',
    appliedDate: 'Oct 24, 2025',
    status: 'Interview',
    resumeUrl: '#'
  },
  {
    id: 4,
    name: 'David Wilson',
    email: 'david.w@email.com',
    phone: '+1 (555) 456-7890',
    job: 'UX Designer',
    experience: '5 years',
    location: 'Remote',
    appliedDate: 'Oct 24, 2025',
    status: 'Shortlisted',
    resumeUrl: '#'
  },
  {
    id: 5,
    name: 'Lisa Anderson',
    email: 'lisa.a@email.com',
    phone: '+1 (555) 567-8901',
    job: 'DevOps Engineer',
    experience: '7 years',
    location: 'Seattle, WA',
    appliedDate: 'Oct 23, 2025',
    status: 'Rejected',
    resumeUrl: '#'
  },
  {
    id: 6,
    name: 'James Martinez',
    email: 'james.m@email.com',
    phone: '+1 (555) 678-9012',
    job: 'Senior Frontend Developer',
    experience: '9 years',
    location: 'Los Angeles, CA',
    appliedDate: 'Oct 23, 2025',
    status: 'Under Review',
    resumeUrl: '#'
  }
];

const getStatusBadge = (status: string) => {
  const variants: Record<string, string> = {
    'Shortlisted': 'bg-green-100 text-green-800 border-green-200',
    'Under Review': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'Interview': 'bg-blue-100 text-blue-800 border-blue-200',
    'Rejected': 'bg-red-100 text-red-800 border-red-200'
  };
  
  return (
    <Badge variant="outline" className={variants[status] || ''}>
      {status}
    </Badge>
  );
};

export default function ApplicantsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterJob, setFilterJob] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const handleStatusChange = (applicantId: number, newStatus: string) => {
    console.log(`Changed status for applicant ${applicantId} to ${newStatus}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <DashboardSidebar type="employer" />
        
        <main className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-gray-900 mb-2">Applicants Management</h1>
            <p className="text-gray-600">Review and manage all candidate applications</p>
          </div>

          {/* Search and Filters */}
          <Card className="p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="text"
                  placeholder="Search by name or email..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <Select value={filterJob} onValueChange={setFilterJob}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by job" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Jobs</SelectItem>
                  <SelectItem value="frontend">Senior Frontend Developer</SelectItem>
                  <SelectItem value="backend">Backend Engineer</SelectItem>
                  <SelectItem value="product">Product Manager</SelectItem>
                  <SelectItem value="ux">UX Designer</SelectItem>
                  <SelectItem value="devops">DevOps Engineer</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="shortlisted">Shortlisted</SelectItem>
                  <SelectItem value="review">Under Review</SelectItem>
                  <SelectItem value="interview">Interview</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Applicants Table */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-gray-900 mb-1">All Applicants</h2>
                <p className="text-gray-600 text-sm">Showing {applicants.length} candidates</p>
              </div>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Job Applied</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Applied Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applicants.map((applicant) => (
                    <TableRow key={applicant.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                              {applicant.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-gray-900">{applicant.name}</p>
                            <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                              <span className="flex items-center gap-1">
                                <Mail className="h-3 w-3" />
                                {applicant.email}
                              </span>
                              <span className="flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {applicant.phone}
                              </span>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{applicant.job}</TableCell>
                      <TableCell className="text-gray-600">{applicant.experience}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1 text-gray-600">
                          <MapPin className="h-3 w-3" />
                          {applicant.location}
                        </div>
                      </TableCell>
                      <TableCell className="text-gray-600">{applicant.appliedDate}</TableCell>
                      <TableCell>
                        <Select 
                          defaultValue={applicant.status.toLowerCase().replace(' ', '-')}
                          onValueChange={(value) => handleStatusChange(applicant.id, value)}
                        >
                          <SelectTrigger className="w-36">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="shortlisted">Shortlisted</SelectItem>
                            <SelectItem value="under-review">Under Review</SelectItem>
                            <SelectItem value="interview">Interview</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" size="sm">
                            View Profile
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Stats Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <Card className="p-4 text-center">
              <p className="text-gray-900 mb-1">6</p>
              <p className="text-sm text-gray-600">Total Applicants</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-gray-900 mb-1">2</p>
              <p className="text-sm text-gray-600">Shortlisted</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-gray-900 mb-1">1</p>
              <p className="text-sm text-gray-600">In Interview</p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-gray-900 mb-1">2</p>
              <p className="text-sm text-gray-600">Under Review</p>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
