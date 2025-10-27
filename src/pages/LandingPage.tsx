import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, TrendingUp, Building2, Users, Award, Briefcase } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import JobCard from '../components/JobCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const featuredJobs = [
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
  }
];

const stats = [
  { icon: Briefcase, value: '10,000+', label: 'Jobs Posted' },
  { icon: Building2, value: '5,000+', label: 'Companies' },
  { icon: Users, value: '50,000+', label: 'Job Seekers' },
  { icon: Award, value: '15,000+', label: 'Successful Hires' }
];

export default function LandingPage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header variant="transparent" />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758520144426-edf40a58f299?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqb2IlMjBpbnRlcnZpZXclMjBvZmZpY2UlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzYxNTY0NDgzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 pt-16">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="mb-6 text-white">
              Find Your Dream Job Today
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Thousands of jobs in technology, marketing, business and more
            </p>
            
            {/* Search Bar */}
            <div className="bg-white rounded-xl shadow-2xl p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Job title or keyword"
                    className="pl-10 bg-white border-gray-200 text-gray-900 placeholder:text-gray-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                <Link to="/jobs">
                  <Button className="w-full md:w-auto bg-[#7C3AED] hover:bg-[#7C3AED]/90 px-8">
                    Search Jobs
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
                    <Icon className="h-8 w-8 text-[#7C3AED]" />
                  </div>
                  <p className="text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-gray-900 mb-2">Featured Jobs</h2>
            <p className="text-gray-600">Hand-picked opportunities just for you</p>
          </div>
          <Link to="/jobs">
            <Button variant="outline" className="border-[#7C3AED] text-[#7C3AED] hover:bg-[#7C3AED] hover:text-white">
              View All Jobs
            </Button>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-white mb-4">Ready to take the next step?</h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of professionals finding their dream jobs
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/signup">
              <Button className="bg-white text-[#7C3AED] hover:bg-gray-100 px-8">
                Create Account
              </Button>
            </Link>
            <Link to="/jobs">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8">
                Browse Jobs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
