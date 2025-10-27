import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Briefcase, Building2, Users, Calendar, Share2, Bookmark } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';

export default function JobDetailsPage() {
  const { id } = useParams();
  const [isSaved, setIsSaved] = useState(false);

  // Mock job data
  const job = {
    id: id,
    title: 'Senior Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    salary: '$120,000 - $160,000',
    type: 'Full-Time',
    posted: '2 days ago',
    applicants: 47,
    description: `We are looking for a talented Senior Frontend Developer to join our dynamic team. In this role, you will be responsible for developing and implementing user interface components using React.js concepts and workflows such as Redux, Flux, and Webpack.`,
    responsibilities: [
      'Develop new user-facing features using React.js',
      'Build reusable components and front-end libraries for future use',
      'Translate designs and wireframes into high-quality code',
      'Optimize components for maximum performance across a vast array of web-capable devices and browsers',
      'Coordinate with the design team and back-end developers'
    ],
    qualifications: [
      '5+ years of experience in frontend development',
      'Strong proficiency in JavaScript, including DOM manipulation and the JavaScript object model',
      'Thorough understanding of React.js and its core principles',
      'Experience with popular React.js workflows (such as Flux or Redux)',
      'Familiarity with newer specifications of EcmaScript',
      'Experience with data structure libraries (e.g., Immutable.js)',
      'Knowledge of modern authorization mechanisms, such as JSON Web Token',
      'Experience with RESTful APIs',
      'Knowledge of modern frontend build pipelines and tools',
      'Experience with common front-end development tools such as Babel, Webpack, NPM, etc.'
    ],
    benefits: [
      'Competitive salary and equity package',
      'Health, dental, and vision insurance',
      '401(k) with company match',
      'Flexible work hours and remote work options',
      'Unlimited PTO',
      'Professional development budget',
      'Modern office with free snacks and drinks',
      'Team building events and activities'
    ],
    companyInfo: {
      industry: 'Technology',
      size: '500-1000 employees',
      founded: '2015',
      website: 'www.techcorp.com'
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <Card className="p-6">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase className="h-10 w-10 text-white" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h1 className="text-gray-900 mb-1">{job.title}</h1>
                      <p className="text-gray-600">{job.company}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setIsSaved(!isSaved)}
                      >
                        <Bookmark className={`h-5 w-5 ${isSaved ? 'fill-current text-[#0A66C2]' : ''}`} />
                      </Button>
                      <Button variant="outline" size="icon">
                        <Share2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      {job.salary}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      Posted {job.posted}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Badge variant="secondary">{job.type}</Badge>
                    <Badge variant="outline">{job.applicants} applicants</Badge>
                  </div>
                </div>
              </div>
            </Card>

            {/* Job Description */}
            <Card className="p-6">
              <h2 className="text-gray-900 mb-4">Job Description</h2>
              <p className="text-gray-600 mb-6">{job.description}</p>

              <Separator className="my-6" />

              <h3 className="text-gray-900 mb-3">Responsibilities</h3>
              <ul className="space-y-2 mb-6">
                {job.responsibilities.map((item, index) => (
                  <li key={index} className="flex gap-2 text-gray-600">
                    <span className="text-[#0A66C2] mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Separator className="my-6" />

              <h3 className="text-gray-900 mb-3">Qualifications</h3>
              <ul className="space-y-2 mb-6">
                {job.qualifications.map((item, index) => (
                  <li key={index} className="flex gap-2 text-gray-600">
                    <span className="text-[#0A66C2] mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Separator className="my-6" />

              <h3 className="text-gray-900 mb-3">Benefits & Perks</h3>
              <ul className="space-y-2">
                {job.benefits.map((item, index) => (
                  <li key={index} className="flex gap-2 text-gray-600">
                    <span className="text-[#0A66C2] mt-1.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card className="p-6 sticky top-24">
              <Button className="w-full bg-[#0A66C2] hover:bg-[#0A66C2]/90 mb-4">
                Apply Now
              </Button>
              <Button variant="outline" className="w-full">
                Save for Later
              </Button>
            </Card>

            {/* Company Info */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">About the Company</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Industry</p>
                    <p className="text-gray-900">{job.companyInfo.industry}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Company Size</p>
                    <p className="text-gray-900">{job.companyInfo.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Founded</p>
                    <p className="text-gray-900">{job.companyInfo.founded}</p>
                  </div>
                </div>
              </div>
              <Separator className="my-4" />
              <Link to={`/companies/${job.company}`}>
                <Button variant="link" className="p-0 text-[#0A66C2]">
                  View Company Profile →
                </Button>
              </Link>
            </Card>

            {/* Similar Jobs */}
            <Card className="p-6">
              <h3 className="text-gray-900 mb-4">Similar Jobs</h3>
              <div className="space-y-4">
                {[
                  { title: 'Frontend Developer', company: 'StartupXYZ' },
                  { title: 'React Developer', company: 'WebCo' },
                  { title: 'UI Engineer', company: 'DesignTech' }
                ].map((similarJob, index) => (
                  <div key={index} className="pb-4 border-b last:border-0 last:pb-0">
                    <h4 className="text-gray-900 mb-1">{similarJob.title}</h4>
                    <p className="text-sm text-gray-600">{similarJob.company}</p>
                  </div>
                ))}
              </div>
              <Link to="/jobs">
                <Button variant="outline" className="w-full mt-4">
                  View All Jobs
                </Button>
              </Link>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
