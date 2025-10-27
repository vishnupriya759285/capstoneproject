import { Link } from 'react-router-dom';
import { MapPin, DollarSign, Clock, Briefcase } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface JobCardProps {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description?: string;
  logo?: string;
}

export default function JobCard({ id, title, company, location, salary, type, description, logo }: JobCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="flex gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
          {logo ? (
            <img src={logo} alt={company} className="w-full h-full object-cover rounded-lg" />
          ) : (
            <Briefcase className="h-8 w-8 text-white" />
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <Link to={`/jobs/${id}`}>
                <h3 className="text-gray-900 hover:text-[#7C3AED] transition-colors mb-1">
                  {title}
                </h3>
              </Link>
              <p className="text-gray-600">{company}</p>
            </div>
            <Badge variant="secondary" className="ml-2">{type}</Badge>
          </div>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {location}
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" />
              {salary}
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Posted 2 days ago
            </div>
          </div>
          
          {description && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {description}
            </p>
          )}
          
          <div className="flex gap-2">
            <Link to={`/jobs/${id}`}>
              <Button className="bg-[#7C3AED] hover:bg-[#7C3AED]/90">
                Apply Now
              </Button>
            </Link>
            <Button variant="outline">
              Save
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
