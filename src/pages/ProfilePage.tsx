import { useState } from 'react';
import { User, Mail, MapPin, Phone, Upload, Plus, X, Briefcase, GraduationCap } from 'lucide-react';
import Header from '../components/Header';
import DashboardSidebar from '../components/DashboardSidebar';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';

export default function ProfilePage() {
  const [skills, setSkills] = useState(['React', 'TypeScript', 'Node.js', 'CSS', 'UI/UX']);
  const [newSkill, setNewSkill] = useState('');
  const [profileData, setProfileData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Experienced frontend developer with a passion for creating beautiful and functional user interfaces.',
    title: 'Senior Frontend Developer'
  });

  const experience = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      period: '2021 - Present',
      description: 'Leading frontend development for multiple projects using React and TypeScript.'
    },
    {
      id: 2,
      title: 'Frontend Developer',
      company: 'WebStudio',
      period: '2019 - 2021',
      description: 'Developed responsive web applications and collaborated with design teams.'
    }
  ];

  const education = [
    {
      id: 1,
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University of California',
      period: '2015 - 2019'
    }
  ];

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Profile updated:', profileData, skills);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <DashboardSidebar type="seeker" />
        
        <main className="flex-1 p-8">
          <div className="max-w-3xl">
            <div className="mb-8">
              <h1 className="text-gray-900 mb-2">My Profile</h1>
              <p className="text-gray-600">Manage your personal information and career details</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Profile Photo & Resume */}
              <Card className="p-6">
                <h2 className="text-gray-900 mb-4">Profile Photo & Resume</h2>
                
                <div className="flex flex-col md:flex-row gap-8">
                  {/* Photo Upload */}
                  <div className="flex flex-col items-center gap-4">
                    <Avatar className="w-32 h-32">
                      <AvatarImage src="" />
                      <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
                        JD
                      </AvatarFallback>
                    </Avatar>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Photo
                    </Button>
                  </div>

                  {/* Resume Upload */}
                  <div className="flex-1">
                    <Label>Resume/CV</Label>
                    <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#0A66C2] transition-colors cursor-pointer">
                      <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600 mb-1">Click to upload or drag and drop</p>
                      <p className="text-xs text-gray-500">PDF, DOC, or DOCX (max 5MB)</p>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      Current resume: <span className="text-[#0A66C2]">john_doe_resume.pdf</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Personal Information */}
              <Card className="p-6">
                <h2 className="text-gray-900 mb-4">Personal Information</h2>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative mt-1">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="name"
                        type="text"
                        className="pl-10"
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="title">Professional Title</Label>
                    <div className="relative mt-1">
                      <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="title"
                        type="text"
                        className="pl-10"
                        value={profileData.title}
                        onChange={(e) => setProfileData({ ...profileData, title: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative mt-1">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        className="pl-10"
                        value={profileData.email}
                        onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative mt-1">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          id="phone"
                          type="tel"
                          className="pl-10"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="location">Location</Label>
                      <div className="relative mt-1">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <Input
                          id="location"
                          type="text"
                          className="pl-10"
                          value={profileData.location}
                          onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="bio">Professional Bio</Label>
                    <Textarea
                      id="bio"
                      className="mt-1"
                      placeholder="Tell us about yourself..."
                      value={profileData.bio}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                      rows={4}
                    />
                  </div>
                </div>
              </Card>

              {/* Skills */}
              <Card className="p-6">
                <h2 className="text-gray-900 mb-4">Skills</h2>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="px-3 py-1.5">
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="ml-2 hover:text-red-500"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Input
                    type="text"
                    placeholder="Add a skill (e.g., React, Python)"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  />
                  <Button type="button" onClick={addSkill}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </Card>

              {/* Experience */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-gray-900">Work Experience</h2>
                  <Button type="button" variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Experience
                  </Button>
                </div>

                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id} className="border-l-2 border-[#0A66C2] pl-4 pb-4 last:pb-0">
                      <h4 className="text-gray-900">{exp.title}</h4>
                      <p className="text-gray-600 text-sm mb-1">{exp.company}</p>
                      <p className="text-gray-500 text-sm mb-2">{exp.period}</p>
                      <p className="text-gray-600 text-sm">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Education */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-gray-900">Education</h2>
                  <Button type="button" variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Education
                  </Button>
                </div>

                <div className="space-y-4">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="h-6 w-6 text-[#0A66C2]" />
                      </div>
                      <div>
                        <h4 className="text-gray-900">{edu.degree}</h4>
                        <p className="text-gray-600 text-sm">{edu.institution}</p>
                        <p className="text-gray-500 text-sm">{edu.period}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Submit Button */}
              <div className="flex gap-4">
                <Button type="submit" className="bg-[#0A66C2] hover:bg-[#0A66C2]/90">
                  Save Changes
                </Button>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
