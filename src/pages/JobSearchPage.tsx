import { useState } from 'react';
import { Search, MapPin, Filter, SlidersHorizontal } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import JobCard from '../components/JobCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import { Slider } from '../components/ui/slider';
import { Card } from '../components/ui/card';

const allJobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    salary: '$120k - $160k',
    type: 'Full-Time',
    description: 'Looking for an experienced frontend developer with React expertise to join our growing team.'
  },
  {
    id: 2,
    title: 'Product Manager',
    company: 'InnovateLabs',
    location: 'New York, NY',
    salary: '$130k - $180k',
    type: 'Full-Time',
    description: 'Lead product strategy and development for our flagship SaaS platform.'
  },
  {
    id: 3,
    title: 'UX Designer',
    company: 'DesignStudio',
    location: 'Remote',
    salary: '$90k - $120k',
    type: 'Full-Time',
    description: 'Create beautiful and intuitive user experiences for web and mobile applications.'
  },
  {
    id: 4,
    title: 'Data Scientist',
    company: 'DataTech Solutions',
    location: 'Boston, MA',
    salary: '$110k - $150k',
    type: 'Full-Time',
    description: 'Work with big data and machine learning to drive business insights and decisions.'
  },
  {
    id: 5,
    title: 'Marketing Manager',
    company: 'GrowthCo',
    location: 'Austin, TX',
    salary: '$95k - $130k',
    type: 'Full-Time',
    description: 'Drive marketing campaigns and brand awareness for a fast-growing startup.'
  },
  {
    id: 6,
    title: 'Backend Developer',
    company: 'CloudTech Inc.',
    location: 'Seattle, WA',
    salary: '$115k - $155k',
    type: 'Full-Time',
    description: 'Build scalable backend systems using Node.js and cloud technologies.'
  },
  {
    id: 7,
    title: 'DevOps Engineer',
    company: 'InfrastructurePro',
    location: 'Remote',
    salary: '$120k - $165k',
    type: 'Contract',
    description: 'Manage and optimize our cloud infrastructure and deployment pipelines.'
  },
  {
    id: 8,
    title: 'Content Writer',
    company: 'MediaHub',
    location: 'Los Angeles, CA',
    salary: '$60k - $85k',
    type: 'Part-Time',
    description: 'Create engaging content for our digital platforms and marketing campaigns.'
  }
];

export default function JobSearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState([0]);
  const [showFilters, setShowFilters] = useState(true);

  const toggleJobType = (type: string) => {
    setJobType(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Search Bar */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Job title or keyword"
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex-1 relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 pointer-events-none z-10" />
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="pl-10">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="sf">San Francisco, CA</SelectItem>
                  <SelectItem value="ny">New York, NY</SelectItem>
                  <SelectItem value="boston">Boston, MA</SelectItem>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="austin">Austin, TX</SelectItem>
                  <SelectItem value="seattle">Seattle, WA</SelectItem>
                  <SelectItem value="la">Los Angeles, CA</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button className="bg-[#7C3AED] hover:bg-[#7C3AED]/90">
              Search
            </Button>

            <Button 
              variant="outline" 
              className="md:hidden"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-5 w-5 mr-2" />
              Filters
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-6">
          {/* Filters Sidebar */}
          <aside className={`${showFilters ? 'block' : 'hidden'} md:block w-full md:w-64 flex-shrink-0`}>
            <Card className="p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <Filter className="h-5 w-5 text-gray-600" />
                <h3 className="text-gray-900">Filters</h3>
              </div>

              {/* Job Type */}
              <div className="mb-6">
                <h4 className="text-gray-900 mb-3">Job Type</h4>
                <div className="space-y-2">
                  {['Full-Time', 'Part-Time', 'Contract', 'Freelance'].map((type) => (
                    <div key={type} className="flex items-center gap-2">
                      <Checkbox
                        id={type}
                        checked={jobType.includes(type)}
                        onCheckedChange={() => toggleJobType(type)}
                      />
                      <Label htmlFor={type} className="cursor-pointer">
                        {type}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="mb-6">
                <h4 className="text-gray-900 mb-3">Experience Level</h4>
                <div className="space-y-2">
                  {['Entry Level', 'Mid Level', 'Senior Level', 'Lead/Manager'].map((level) => (
                    <div key={level} className="flex items-center gap-2">
                      <Checkbox id={level} />
                      <Label htmlFor={level} className="cursor-pointer">
                        {level}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Salary Range */}
              <div className="mb-6">
                <h4 className="text-gray-900 mb-3">Salary Range</h4>
                <Slider
                  value={salaryRange}
                  onValueChange={setSalaryRange}
                  max={200}
                  step={10}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>$0k</span>
                  <span>${salaryRange[0]}k+</span>
                </div>
              </div>

              {/* Work Mode */}
              <div className="mb-6">
                <h4 className="text-gray-900 mb-3">Work Mode</h4>
                <div className="space-y-2">
                  {['Remote', 'Hybrid', 'On-site'].map((mode) => (
                    <div key={mode} className="flex items-center gap-2">
                      <Checkbox id={mode} />
                      <Label htmlFor={mode} className="cursor-pointer">
                        {mode}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  setJobType([]);
                  setSalaryRange([0]);
                }}
              >
                Clear All
              </Button>
            </Card>
          </aside>

          {/* Job Listings */}
          <main className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-gray-900">Available Jobs</h2>
                <p className="text-gray-600">Showing {allJobs.length} results</p>
              </div>
              <Select defaultValue="recent">
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="salary">Highest Salary</SelectItem>
                  <SelectItem value="relevant">Most Relevant</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              {allJobs.map((job) => (
                <JobCard key={job.id} {...job} />
              ))}
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
