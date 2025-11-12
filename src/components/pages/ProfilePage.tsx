import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { User as UserIcon, Building2, Mail, Phone, MapPin, Briefcase, GraduationCap, Award, Plus, Trash2, Link as LinkIcon, Shield, Bell, Eye, EyeOff, Globe, Upload, ExternalLink, Camera, CheckCircle, XCircle, Clock, Users } from 'lucide-react';
import { toast } from 'sonner';
import { User } from '../../App';

interface ProfilePageProps {
  user: User;
}

export function ProfilePage({ user }: ProfilePageProps) {
  if (user.role === 'jobseeker') {
    return <JobseekerProfile user={user} />;
  } else if (user.role === 'employer') {
    return <EmployerProfile user={user} />;
  } else {
    return <AdminProfile user={user} />;
  }
}

function JobseekerProfile({ user }: { user: User }) {
  const navigate = useNavigate();
  const [editingSections, setEditingSections] = useState<Record<string, boolean>>({});
  const [skills, setSkills] = useState(['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Next.js', 'Git', 'Problem Solving', 'Team Collaboration']);
  const [newSkill, setNewSkill] = useState('');

  // State for profile data
  const [profileData, setProfileData] = useState({
    professionalHeadline: 'Frontend Developer | React & TypeScript Specialist',
    fullName: user.name,
    email: user.email,
    phone: '+62 812-3456-7890',
    address: 'Jl. Sudirman No. 123, Jakarta Selatan 12190',
    dateOfBirth: '1995-05-15',
    gender: 'female',
    nationality: 'Indonesia',
    bio: 'Passionate Frontend Developer dengan 3+ tahun pengalaman dalam membangun aplikasi web modern. Saya berfokus pada pengembangan antarmuka yang intuitif dan responsif menggunakan teknologi terkini seperti React, TypeScript, dan Tailwind CSS.',
  });

  const toggleEditSection = (section: string) => {
    setEditingSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSaveSection = (section: string) => {
    toast.success(`${section} berhasil disimpan!`);
    toggleEditSection(section);
  };

  const handleCancelSection = (section: string) => {
    toggleEditSection(section);
  };

  const addSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter(s => s !== skill));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <Card className="border-pink-100 mb-6 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-pink-400 via-fuchsia-400 to-pink-500"></div>
          <CardContent className="relative pt-0 pb-6">
            <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-16">
              {/* Profile Picture */}
              <div className="relative group">
                <div className="w-32 h-32 bg-gradient-to-br from-pink-100 to-fuchsia-100 border-4 border-white rounded-full flex items-center justify-center shadow-lg">
                  <UserIcon className="w-16 h-16 text-pink-600" />
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-pink-500 hover:bg-pink-600 rounded-full flex items-center justify-center shadow-lg transition-colors">
                  <Camera className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Profile Info */}
              <div className="flex-1 md:mb-4">
                <h1 className="text-pink-900 mb-1">{profileData.fullName}</h1>
                <p className="text-gray-600 mb-3">{profileData.professionalHeadline}</p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-green-100 text-green-700">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Profile Complete
                  </Badge>
                  <Badge variant="outline" className="border-pink-300 text-pink-700">
                    <Mail className="w-3 h-3 mr-1" />
                    Email Verified
                  </Badge>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 md:mb-4">
                <Button 
                  variant="outline"
                  className="border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Public Profile
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabbed Content */}
        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white border border-pink-100">
            <TabsTrigger value="personal" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Personal Info
            </TabsTrigger>
            <TabsTrigger value="experience" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Experience
            </TabsTrigger>
            <TabsTrigger value="education" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Education
            </TabsTrigger>
            <TabsTrigger value="skills" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Skills
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Personal Information Tab */}
          <TabsContent value="personal">
            <Card className="border-pink-100">
              <CardHeader className="border-b border-pink-100">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-pink-900">Personal Information</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Manage your personal details and contact information</p>
                  </div>
                  {!editingSections.personal && (
                    <Button 
                      onClick={() => toggleEditSection('personal')}
                      variant="outline"
                      className="border-pink-300 text-pink-600 hover:bg-pink-50"
                    >
                      Edit Section
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Professional Headline */}
                <div>
                  <Label htmlFor="headline">Professional Headline *</Label>
                  <Input 
                    id="headline"
                    placeholder="e.g., Frontend Developer | React Specialist"
                    value={profileData.professionalHeadline}
                    onChange={(e) => setProfileData({...profileData, professionalHeadline: e.target.value})}
                    disabled={!editingSections.personal}
                    className="border-pink-200 mt-2"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    This appears at the top of your profile and in search results
                  </p>
                </div>

                <Separator />

                {/* Basic Information Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="fullname">Full Name *</Label>
                    <Input 
                      id="fullname"
                      value={profileData.fullName}
                      onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                      disabled={!editingSections.personal}
                      className="border-pink-200 mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <div className="relative mt-2">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input 
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        disabled={!editingSections.personal}
                        className="border-pink-200 pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <div className="relative mt-2">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input 
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        disabled={!editingSections.personal}
                        className="border-pink-200 pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input 
                      id="dob"
                      type="date"
                      value={profileData.dateOfBirth}
                      onChange={(e) => setProfileData({...profileData, dateOfBirth: e.target.value})}
                      disabled={!editingSections.personal}
                      className="border-pink-200 mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="gender">Gender (Optional)</Label>
                    <Select 
                      value={profileData.gender}
                      onValueChange={(value) => setProfileData({...profileData, gender: value})}
                      disabled={!editingSections.personal}
                    >
                      <SelectTrigger className="border-pink-200 mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="non-binary">Non-binary</SelectItem>
                        <SelectItem value="prefer-not-say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="nationality">Nationality</Label>
                    <Input 
                      id="nationality"
                      value={profileData.nationality}
                      onChange={(e) => setProfileData({...profileData, nationality: e.target.value})}
                      disabled={!editingSections.personal}
                      className="border-pink-200 mt-2"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="address">Current Address</Label>
                    <div className="relative mt-2">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Textarea 
                        id="address"
                        value={profileData.address}
                        onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                        disabled={!editingSections.personal}
                        className="border-pink-200 pl-10"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* About/Bio */}
                <div>
                  <Label htmlFor="bio">About Me / Professional Summary</Label>
                  <Textarea 
                    id="bio"
                    placeholder="Tell employers about yourself, your experience, skills, and career goals..."
                    value={profileData.bio}
                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    disabled={!editingSections.personal}
                    className="border-pink-200 mt-2"
                    rows={5}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Tip: A compelling summary can significantly increase employer interest
                  </p>
                </div>

                {/* Action Buttons */}
                {editingSections.personal && (
                  <div className="flex justify-end gap-3 pt-4 border-t border-pink-100">
                    <Button 
                      variant="outline"
                      onClick={() => handleCancelSection('personal')}
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={() => handleSaveSection('Personal Information')}
                      className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                    >
                      Save Changes
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Work Experience Tab */}
          <TabsContent value="experience">
            <Card className="border-pink-100">
              <CardHeader className="border-b border-pink-100">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-pink-900">Work Experience</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Add your professional experience and achievements</p>
                  </div>
                  <Button 
                    onClick={() => toggleEditSection('experience')}
                    variant="outline" 
                    className="border-pink-300 text-pink-600 hover:bg-pink-50"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Experience
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Experience Entry 1 */}
                <div className="relative border-l-4 border-pink-300 pl-6 pb-6">
                  <div className="absolute -left-[13px] top-0 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                    <Briefcase className="w-3 h-3 text-white" />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <Input 
                          placeholder="Job Title / Position *"
                          defaultValue="Frontend Developer"
                          className="border-pink-200 mb-2 text-lg"
                        />
                        <Input 
                          placeholder="Company Name *"
                          defaultValue="PT Tech Solutions Indonesia"
                          className="border-pink-200 mb-2"
                        />
                        <div className="grid grid-cols-2 gap-2 mb-2">
                          <div>
                            <Label className="text-xs text-gray-600">Start Date</Label>
                            <Input 
                              type="month"
                              defaultValue="2022-01"
                              className="border-pink-200 mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-gray-600">End Date</Label>
                            <div className="flex gap-2 mt-1">
                              <Input 
                                type="month"
                                placeholder="Present"
                                className="border-pink-200"
                              />
                              <Button 
                                size="sm" 
                                variant="outline"
                                className="border-pink-300 text-pink-600 hover:bg-pink-50 whitespace-nowrap"
                              >
                                Present
                              </Button>
                            </div>
                          </div>
                        </div>
                        <div className="mt-3">
                          <Label className="text-xs text-gray-600">Responsibilities & Achievements</Label>
                          <Textarea 
                            placeholder="• Describe your key responsibilities&#10;• List major achievements and impacts&#10;• Highlight technologies and tools used&#10;• Quantify results where possible (e.g., 'Improved performance by 40%')"
                            defaultValue="• Developing and maintaining web applications using React, TypeScript, and Tailwind CSS&#10;• Collaborating with UX/UI designers to implement pixel-perfect, responsive designs&#10;• Optimizing application performance, resulting in 40% faster load times&#10;• Conducting code reviews and mentoring 2 junior developers&#10;• Implementing CI/CD pipelines and automated testing with Jest and Cypress"
                            className="border-pink-200 mt-1"
                            rows={6}
                          />
                          <p className="text-xs text-gray-500 mt-1">
                            💡 Tip: Use bullet points and start with action verbs for better readability
                          </p>
                        </div>
                      </div>
                      <Button 
                        size="sm"
                        variant="ghost"
                        className="text-red-600 hover:bg-red-50 ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Experience Entry 2 */}
                <div className="relative border-l-4 border-pink-300 pl-6 pb-6">
                  <div className="absolute -left-[13px] top-0 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                    <Briefcase className="w-3 h-3 text-white" />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <Input 
                          placeholder="Job Title / Position *"
                          defaultValue="Junior Frontend Developer"
                          className="border-pink-200 mb-2 text-lg"
                        />
                        <Input 
                          placeholder="Company Name *"
                          defaultValue="Startup Digital Indonesia"
                          className="border-pink-200 mb-2"
                        />
                        <div className="grid grid-cols-2 gap-2 mb-2">
                          <div>
                            <Label className="text-xs text-gray-600">Start Date</Label>
                            <Input 
                              type="month"
                              defaultValue="2020-06"
                              className="border-pink-200 mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-gray-600">End Date</Label>
                            <Input 
                              type="month"
                              defaultValue="2021-12"
                              className="border-pink-200 mt-1"
                            />
                          </div>
                        </div>
                        <div className="mt-3">
                          <Label className="text-xs text-gray-600">Responsibilities & Achievements</Label>
                          <Textarea 
                            placeholder="Describe your responsibilities and achievements..."
                            defaultValue="• Assisted development team in building new features using React and Redux&#10;• Performed bug fixing and participated in code reviews&#10;• Learned and implemented best practices in web development&#10;• Contributed to improving user interface designs based on feedback"
                            className="border-pink-200 mt-1"
                            rows={4}
                          />
                        </div>
                      </div>
                      <Button 
                        size="sm"
                        variant="ghost"
                        className="text-red-600 hover:bg-red-50 ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-pink-100">
                  <Button variant="outline">
                    Cancel
                  </Button>
                  <Button 
                    onClick={() => toast.success('Work experience saved successfully!')}
                    className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                  >
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Education Tab */}
          <TabsContent value="education">
            <Card className="border-pink-100">
              <CardHeader className="border-b border-pink-100">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-pink-900">Education</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Add your educational background and qualifications</p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="border-pink-300 text-pink-600 hover:bg-pink-50"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Education
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                {/* Education Entry */}
                <div className="relative border-l-4 border-pink-300 pl-6 pb-6">
                  <div className="absolute -left-[13px] top-0 w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-3 h-3 text-white" />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <Input 
                          placeholder="Degree / Major *"
                          defaultValue="Bachelor of Computer Science (S1 Teknik Informatika)"
                          className="border-pink-200 mb-2 text-lg"
                        />
                        <Input 
                          placeholder="Institution Name *"
                          defaultValue="Universitas Indonesia"
                          className="border-pink-200 mb-2"
                        />
                        <div className="grid grid-cols-3 gap-2 mb-2">
                          <div>
                            <Label className="text-xs text-gray-600">Start Year</Label>
                            <Input 
                              type="number"
                              placeholder="2016"
                              defaultValue="2016"
                              className="border-pink-200 mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-gray-600">Graduation Year</Label>
                            <Input 
                              type="number"
                              placeholder="2020"
                              defaultValue="2020"
                              className="border-pink-200 mt-1"
                            />
                          </div>
                          <div>
                            <Label className="text-xs text-gray-600">GPA (Optional)</Label>
                            <Input 
                              placeholder="3.75"
                              defaultValue="3.75 / 4.00"
                              className="border-pink-200 mt-1"
                            />
                          </div>
                        </div>
                      </div>
                      <Button 
                        size="sm"
                        variant="ghost"
                        className="text-red-600 hover:bg-red-50 ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Certifications & Awards */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-pink-900">Certifications & Awards</h3>
                    <Button 
                      size="sm"
                      variant="outline" 
                      className="border-pink-300 text-pink-600 hover:bg-pink-50"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Certification
                    </Button>
                  </div>

                  <div className="space-y-3">
                    {/* Certification Entry 1 */}
                    <div className="flex items-start justify-between p-4 bg-pink-50 rounded-lg border border-pink-100">
                      <div className="flex items-start gap-3 flex-1">
                        <Award className="w-5 h-5 text-pink-600 mt-1 flex-shrink-0" />
                        <div className="flex-1 space-y-2">
                          <Input 
                            placeholder="Certification / Award Name *"
                            defaultValue="AWS Certified Developer - Associate"
                            className="border-pink-200 bg-white"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <Input 
                              placeholder="Issuing Organization *"
                              defaultValue="Amazon Web Services (AWS)"
                              className="border-pink-200 bg-white"
                            />
                            <Input 
                              type="month"
                              defaultValue="2023-06"
                              className="border-pink-200 bg-white"
                            />
                          </div>
                        </div>
                      </div>
                      <Button 
                        size="sm"
                        variant="ghost"
                        className="text-red-600 hover:bg-red-50 ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>

                    {/* Certification Entry 2 */}
                    <div className="flex items-start justify-between p-4 bg-pink-50 rounded-lg border border-pink-100">
                      <div className="flex items-start gap-3 flex-1">
                        <Award className="w-5 h-5 text-pink-600 mt-1 flex-shrink-0" />
                        <div className="flex-1 space-y-2">
                          <Input 
                            placeholder="Certification / Award Name *"
                            defaultValue="React Advanced Certification"
                            className="border-pink-200 bg-white"
                          />
                          <div className="grid grid-cols-2 gap-2">
                            <Input 
                              placeholder="Issuing Organization *"
                              defaultValue="Meta (Facebook)"
                              className="border-pink-200 bg-white"
                            />
                            <Input 
                              type="month"
                              defaultValue="2022-11"
                              className="border-pink-200 bg-white"
                            />
                          </div>
                        </div>
                      </div>
                      <Button 
                        size="sm"
                        variant="ghost"
                        className="text-red-600 hover:bg-red-50 ml-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-pink-100">
                  <Button variant="outline">
                    Cancel
                  </Button>
                  <Button 
                    onClick={() => toast.success('Education saved successfully!')}
                    className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                  >
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills">
            <Card className="border-pink-100">
              <CardHeader className="border-b border-pink-100">
                <div>
                  <CardTitle className="text-pink-900">Skills & Competencies</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Showcase your technical and soft skills to potential employers</p>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  {/* Add New Skill */}
                  <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
                    <Label className="mb-2 block">Add New Skill</Label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="e.g., Python, Leadership, Figma..."
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                        className="border-pink-200 bg-white"
                      />
                      <Button 
                        onClick={addSkill}
                        className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      💡 Tip: Add both technical skills (e.g., React, Python) and soft skills (e.g., Leadership, Communication)
                    </p>
                  </div>

                  <Separator />

                  {/* Skills Display */}
                  <div>
                    <h3 className="text-pink-900 mb-4">Your Skills ({skills.length})</h3>
                    {skills.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill) => (
                          <Badge 
                            key={skill} 
                            className="px-4 py-2 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white hover:from-pink-600 hover:to-fuchsia-700 cursor-pointer"
                          >
                            {skill}
                            <button 
                              onClick={() => removeSkill(skill)}
                              className="ml-2 hover:text-red-200 transition-colors"
                            >
                              ×
                            </button>
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <p>No skills added yet. Add your first skill above!</p>
                      </div>
                    )}
                  </div>

                  {/* Suggested Skills */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="text-sm text-blue-900 mb-2">💡 Suggested Skills for Frontend Developers:</h4>
                    <div className="flex flex-wrap gap-2">
                      {['HTML5', 'CSS3', 'Responsive Design', 'REST APIs', 'GraphQL', 'Redux', 'Vue.js', 'Webpack', 'Agile', 'Git'].map(skill => (
                        <Badge 
                          key={skill}
                          variant="outline"
                          className="border-blue-300 text-blue-700 cursor-pointer hover:bg-blue-100"
                          onClick={() => {
                            if (!skills.includes(skill)) {
                              setSkills([...skills, skill]);
                              toast.success(`Added ${skill} to your skills`);
                            }
                          }}
                        >
                          + {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-6 border-t border-pink-100 mt-6">
                  <Button variant="outline">
                    Cancel
                  </Button>
                  <Button 
                    onClick={() => toast.success('Skills saved successfully!')}
                    className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                  >
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio">
            <Card className="border-pink-100">
              <CardHeader className="border-b border-pink-100">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-pink-900">Portfolio & Projects</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Showcase your work with links to your projects and online presence</p>
                  </div>
                  <Button 
                    variant="outline" 
                    className="border-pink-300 text-pink-600 hover:bg-pink-50"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Link
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Portfolio Link 1 */}
                <div className="flex items-center justify-between p-4 bg-pink-50 rounded-lg border border-pink-100">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-pink-200 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Globe className="w-5 h-5 text-pink-700" />
                    </div>
                    <div className="flex-1 grid grid-cols-2 gap-4">
                      <Input 
                        placeholder="Project Name / Platform"
                        defaultValue="Personal Website"
                        className="border-pink-200 bg-white"
                      />
                      <div className="relative">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input 
                          placeholder="https://..."
                          defaultValue="https://sarahwijaya.dev"
                          className="border-pink-200 bg-white pl-10"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-2">
                    <Button 
                      size="sm"
                      variant="ghost"
                      className="text-pink-600 hover:bg-pink-100"
                      onClick={() => window.open('https://sarahwijaya.dev', '_blank')}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="sm"
                      variant="ghost"
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Portfolio Link 2 - GitHub */}
                <div className="flex items-center justify-between p-4 bg-pink-50 rounded-lg border border-pink-100">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                    </div>
                    <div className="flex-1 grid grid-cols-2 gap-4">
                      <Input 
                        placeholder="Project Name / Platform"
                        defaultValue="GitHub Profile"
                        className="border-pink-200 bg-white"
                      />
                      <div className="relative">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input 
                          placeholder="https://..."
                          defaultValue="https://github.com/sarahwijaya"
                          className="border-pink-200 bg-white pl-10"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-2">
                    <Button 
                      size="sm"
                      variant="ghost"
                      className="text-pink-600 hover:bg-pink-100"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="sm"
                      variant="ghost"
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Portfolio Link 3 - LinkedIn */}
                <div className="flex items-center justify-between p-4 bg-pink-50 rounded-lg border border-pink-100">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                    </div>
                    <div className="flex-1 grid grid-cols-2 gap-4">
                      <Input 
                        placeholder="Project Name / Platform"
                        defaultValue="LinkedIn Profile"
                        className="border-pink-200 bg-white"
                      />
                      <div className="relative">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input 
                          placeholder="https://..."
                          defaultValue="https://linkedin.com/in/sarahwijaya"
                          className="border-pink-200 bg-white pl-10"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-2">
                    <Button 
                      size="sm"
                      variant="ghost"
                      className="text-pink-600 hover:bg-pink-100"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="sm"
                      variant="ghost"
                      className="text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Helpful Info */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
                  <h4 className="text-sm text-blue-900 mb-2">💡 Pro Tip:</h4>
                  <p className="text-sm text-blue-800">
                    Adding portfolio links can increase your profile views by up to 70%. Include your GitHub, personal website, Behance, or any relevant project showcases.
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-pink-100">
                  <Button variant="outline">
                    Cancel
                  </Button>
                  <Button 
                    onClick={() => toast.success('Portfolio links saved successfully!')}
                    className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                  >
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="space-y-6">
              {/* Privacy & Preferences */}
              <Card className="border-pink-100">
                <CardHeader className="border-b border-pink-100">
                  <CardTitle className="text-pink-900">Privacy & Preferences</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Control who can see your profile and how you receive notifications</p>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                        <Eye className="w-5 h-5 text-pink-600" />
                      </div>
                      <div>
                        <Label>Profile Visibility</Label>
                        <p className="text-sm text-gray-500">Control who can view your profile</p>
                      </div>
                    </div>
                    <Select defaultValue="public">
                      <SelectTrigger className="w-64 border-pink-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">
                          <div className="flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            <span>Public - Visible to everyone</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="verified">
                          <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            <span>Verified Employers Only</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="applied">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            <span>Applied Employers Only</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="private">
                          <div className="flex items-center gap-2">
                            <EyeOff className="w-4 h-4" />
                            <span>Private - Hidden from all</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Bell className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <Label>Job Alert Emails</Label>
                        <p className="text-sm text-gray-500">Receive daily/weekly emails about new job matches</p>
                      </div>
                    </div>
                    <Select defaultValue="daily">
                      <SelectTrigger className="w-48 border-pink-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="instant">Instant</SelectItem>
                        <SelectItem value="daily">Daily Digest</SelectItem>
                        <SelectItem value="weekly">Weekly Digest</SelectItem>
                        <SelectItem value="off">Off</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Bell className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <Label>Application Status Updates</Label>
                        <p className="text-sm text-gray-500">Get notified when employers view or update your applications</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Bell className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <Label>Events & Workshops Notifications</Label>
                        <p className="text-sm text-gray-500">Receive updates about career events and workshops</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Bell className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <Label>Articles & Resources</Label>
                        <p className="text-sm text-gray-500">Get notified about new career articles and resources</p>
                      </div>
                    </div>
                    <Switch />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-pink-100">
                    <Button variant="outline">
                      Reset to Default
                    </Button>
                    <Button 
                      onClick={() => toast.success('Preferences saved successfully!')}
                      className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                    >
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Account Settings */}
              <Card className="border-pink-100">
                <CardHeader className="border-b border-pink-100">
                  <CardTitle className="text-pink-900">Account Settings</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Manage your account security and data</p>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="text-pink-900 mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input 
                          id="current-password"
                          type="password"
                          placeholder="••••••••"
                          className="border-pink-200 mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="new-password">New Password</Label>
                        <Input 
                          id="new-password"
                          type="password"
                          placeholder="••••••••"
                          className="border-pink-200 mt-2"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Must be at least 8 characters with letters and numbers
                        </p>
                      </div>
                      <div>
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <Input 
                          id="confirm-password"
                          type="password"
                          placeholder="••••••••"
                          className="border-pink-200 mt-2"
                        />
                      </div>
                      <Button 
                        onClick={() => toast.success('Password updated successfully!')}
                        className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                      >
                        Update Password
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-pink-900 mb-4">Account Data</h3>
                    <div className="space-y-3">
                      <Button 
                        variant="outline"
                        className="w-full justify-start border-pink-300 text-pink-600 hover:bg-pink-50"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Download My Data
                      </Button>
                      <Button 
                        variant="outline"
                        className="w-full justify-start border-red-300 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Account
                      </Button>
                      <p className="text-xs text-gray-500">
                        Deleting your account is permanent and cannot be undone. All your data will be removed.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function EmployerProfile({ user }: { user: User }) {
  const navigate = useNavigate();
  const [editingSections, setEditingSections] = useState<Record<string, boolean>>({});

  const toggleEditSection = (section: string) => {
    setEditingSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleSaveSection = (section: string) => {
    toast.success(`${section} berhasil disimpan!`);
    toggleEditSection(section);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Company Header */}
        <Card className="border-pink-100 mb-6 overflow-hidden">
          <div className="h-48 bg-gradient-to-r from-pink-400 via-fuchsia-400 to-pink-500 relative">
            <button className="absolute bottom-4 right-4 px-4 py-2 bg-white/90 hover:bg-white rounded-lg flex items-center gap-2 shadow-lg transition-colors">
              <Camera className="w-4 h-4 text-pink-600" />
              <span className="text-sm text-pink-600">Change Cover</span>
            </button>
          </div>
          <CardContent className="relative pt-0 pb-6">
            <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-20">
              {/* Company Logo */}
              <div className="relative group">
                <div className="w-40 h-40 bg-white border-4 border-white rounded-lg flex items-center justify-center shadow-lg">
                  <Building2 className="w-20 h-20 text-pink-600" />
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-pink-500 hover:bg-pink-600 rounded-lg flex items-center justify-center shadow-lg transition-colors">
                  <Camera className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Company Info */}
              <div className="flex-1 md:mb-4">
                <h1 className="text-pink-900 mb-1">{user.name}</h1>
                <p className="text-gray-600 mb-3">Teknologi & IT • 100-500 karyawan</p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-yellow-100 text-yellow-700">
                    <Clock className="w-3 h-3 mr-1" />
                    Verification Pending
                  </Badge>
                  <Badge variant="outline" className="border-pink-300 text-pink-700">
                    <Mail className="w-3 h-3 mr-1" />
                    Email Verified
                  </Badge>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 md:mb-4">
                <Button 
                  variant="outline"
                  className="border-pink-300 text-pink-600 hover:bg-pink-50"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Public Page
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabbed Content */}
        <Tabs defaultValue="company" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-white border border-pink-100">
            <TabsTrigger value="company" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Company Info
            </TabsTrigger>
            <TabsTrigger value="branding" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Branding & Media
            </TabsTrigger>
            <TabsTrigger value="verification" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Verification
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-pink-50 data-[state=active]:text-pink-700">
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Company Information Tab */}
          <TabsContent value="company">
            <Card className="border-pink-100">
              <CardHeader className="border-b border-pink-100">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-pink-900">Company Information</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Manage your company's public-facing information</p>
                  </div>
                  {!editingSections.company && (
                    <Button 
                      onClick={() => toggleEditSection('company')}
                      variant="outline"
                      className="border-pink-300 text-pink-600 hover:bg-pink-50"
                    >
                      Edit Section
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <Label htmlFor="company-name">Company Name *</Label>
                    <Input 
                      id="company-name"
                      defaultValue={user.name}
                      disabled={!editingSections.company}
                      className="border-pink-200 mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="industry">Industry Sector *</Label>
                    <Select disabled={!editingSections.company}>
                      <SelectTrigger className="border-pink-200 mt-2">
                        <SelectValue placeholder="Select industry" defaultValue="tech" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tech">Teknologi & IT</SelectItem>
                        <SelectItem value="finance">Keuangan & Perbankan</SelectItem>
                        <SelectItem value="ecommerce">E-Commerce & Retail</SelectItem>
                        <SelectItem value="marketing">Marketing & Advertising</SelectItem>
                        <SelectItem value="healthcare">Kesehatan</SelectItem>
                        <SelectItem value="education">Pendidikan</SelectItem>
                        <SelectItem value="manufacturing">Manufaktur</SelectItem>
                        <SelectItem value="other">Lainnya</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="company-size">Company Size *</Label>
                    <Select disabled={!editingSections.company}>
                      <SelectTrigger className="border-pink-200 mt-2">
                        <SelectValue placeholder="Select size" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1-10">1-10 karyawan</SelectItem>
                        <SelectItem value="10-50">10-50 karyawan</SelectItem>
                        <SelectItem value="50-100">50-100 karyawan</SelectItem>
                        <SelectItem value="100-500">100-500 karyawan</SelectItem>
                        <SelectItem value="500+">500+ karyawan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="company-email">Company Email *</Label>
                    <div className="relative mt-2">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input 
                        id="company-email"
                        type="email"
                        defaultValue={user.email}
                        disabled={!editingSections.company}
                        className="border-pink-200 pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="company-phone">Company Phone *</Label>
                    <div className="relative mt-2">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input 
                        id="company-phone"
                        defaultValue="+62 21-1234-5678"
                        disabled={!editingSections.company}
                        className="border-pink-200 pl-10"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="website">Company Website</Label>
                    <div className="relative mt-2">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input 
                        id="website"
                        placeholder="https://www.company.com"
                        defaultValue="https://www.digitalindonesia.com"
                        disabled={!editingSections.company}
                        className="border-pink-200 pl-10"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="location">Main Office Location *</Label>
                    <div className="relative mt-2">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Textarea 
                        id="location"
                        defaultValue="Jl. Jenderal Sudirman Kav. 52-53, SCBD, Jakarta Selatan 12190, Indonesia"
                        disabled={!editingSections.company}
                        className="border-pink-200 pl-10"
                        rows={2}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      💡 Tip: A complete address helps jobseekers plan their commute
                    </p>
                  </div>

                  <div className="md:col-span-2">
                    <Label htmlFor="contact-person">Key Contact Person</Label>
                    <Input 
                      id="contact-person"
                      placeholder="Name of HR Manager or Recruiter"
                      defaultValue="Diana Pratiwi - HR Manager"
                      disabled={!editingSections.company}
                      className="border-pink-200 mt-2"
                    />
                  </div>
                </div>

                <Separator />

                {/* Company Description */}
                <div>
                  <Label htmlFor="description">Company Description *</Label>
                  <Textarea 
                    id="description"
                    placeholder="Describe your company, mission, vision, products/services..."
                    defaultValue="PT Digital Indonesia adalah perusahaan teknologi terkemuka yang berfokus pada pengembangan solusi digital inovatif untuk berbagai industri. Kami berkomitmen untuk menciptakan lingkungan kerja yang inklusif, mendukung pertumbuhan karir semua karyawan, dan memberdayakan perempuan profesional di bidang teknologi.&#10;&#10;Didirikan pada tahun 2010, kami telah melayani lebih dari 500 klien di Indonesia dan Asia Tenggara. Tim kami terdiri dari para profesional berpengalaman yang passionate tentang inovasi dan teknologi."
                    disabled={!editingSections.company}
                    className="border-pink-200 mt-2"
                    rows={6}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    💡 Tip: A compelling company description can increase application rates by up to 60%
                  </p>
                </div>

                <Separator />

                {/* Company Culture & Values */}
                <div>
                  <Label htmlFor="culture">Company Culture & Values</Label>
                  <Textarea 
                    id="culture"
                    placeholder="Describe your company culture, work environment, and core values..."
                    defaultValue="Kami percaya pada:&#10;• Kolaborasi dan teamwork&#10;• Inovasi dan continuous learning&#10;• Work-life balance&#10;• Diversity dan inclusion&#10;• Transparency dan open communication&#10;&#10;Di Digital Indonesia, setiap suara didengar dan setiap ide dihargai."
                    disabled={!editingSections.company}
                    className="border-pink-200 mt-2"
                    rows={5}
                  />
                </div>

                <Separator />

                {/* Benefits */}
                <div>
                  <Label htmlFor="benefits">Employee Benefits & Perks</Label>
                  <Textarea 
                    id="benefits"
                    placeholder="List the benefits and perks you offer to employees..."
                    defaultValue="• Asuransi kesehatan comprehensive (termasuk keluarga)&#10;• Flexible working hours&#10;• Remote work option (hybrid)&#10;• Learning & development budget (Rp 10 juta/tahun)&#10;• Annual company retreat&#10;• Maternity leave 6 bulan (fully paid)&#10;• Paternity leave 2 minggu&#10;• Free lunch & snacks&#10;• Gym membership subsidy&#10;• Mental health support program"
                    disabled={!editingSections.company}
                    className="border-pink-200 mt-2"
                    rows={6}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    💡 Tip: Clear benefits information attracts quality candidates
                  </p>
                </div>

                {/* Action Buttons */}
                {editingSections.company && (
                  <div className="flex justify-end gap-3 pt-4 border-t border-pink-100">
                    <Button 
                      variant="outline"
                      onClick={() => toggleEditSection('company')}
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={() => handleSaveSection('Company Information')}
                      className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                    >
                      Save Changes
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Branding & Media Tab */}
          <TabsContent value="branding">
            <Card className="border-pink-100">
              <CardHeader className="border-b border-pink-100">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-pink-900">Branding & Media</CardTitle>
                    <p className="text-sm text-gray-600 mt-1">Manage your company's visual identity and social media presence</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-8">
                {/* Company Logo */}
                <div>
                  <Label className="mb-3 block">Company Logo</Label>
                  <div className="flex items-start gap-6">
                    <div className="w-32 h-32 bg-gradient-to-br from-pink-100 to-fuchsia-100 rounded-lg flex items-center justify-center border-2 border-pink-200 flex-shrink-0">
                      <Building2 className="w-16 h-16 text-pink-600" />
                    </div>
                    <div className="flex-1">
                      <div className="space-y-3">
                        <Button 
                          variant="outline"
                          className="border-pink-300 text-pink-600 hover:bg-pink-50"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Upload New Logo
                        </Button>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>• Recommended size: <strong>500x500 pixels</strong></p>
                          <p>• Format: <strong>PNG or JPG</strong></p>
                          <p>• Max file size: <strong>2MB</strong></p>
                          <p>• Square aspect ratio preferred</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Cover Image */}
                <div>
                  <Label className="mb-3 block">Cover Image / Banner</Label>
                  <div className="space-y-4">
                    <div className="w-full h-48 bg-gradient-to-r from-pink-100 via-purple-100 to-fuchsia-100 rounded-lg flex items-center justify-center border-2 border-pink-200">
                      <div className="text-center text-gray-500">
                        <Building2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Cover Image Preview</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <Button 
                        variant="outline"
                        className="border-pink-300 text-pink-600 hover:bg-pink-50"
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Cover Image
                      </Button>
                      <Button 
                        variant="outline"
                        className="border-gray-300 text-gray-600 hover:bg-gray-50"
                      >
                        Remove
                      </Button>
                    </div>
                    <div className="text-sm text-gray-600 space-y-1">
                      <p>• Recommended size: <strong>1200x400 pixels</strong></p>
                      <p>• Format: <strong>PNG or JPG</strong></p>
                      <p>• Max file size: <strong>5MB</strong></p>
                      <p>• Wide aspect ratio (3:1) preferred</p>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Social Media Links */}
                <div>
                  <Label className="mb-3 block">Social Media Profiles (Optional)</Label>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs text-gray-600">LinkedIn</Label>
                      <div className="relative mt-1">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input 
                          placeholder="https://linkedin.com/company/..."
                          defaultValue="https://linkedin.com/company/digitalindonesia"
                          className="border-pink-200 pl-10"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs text-gray-600">Instagram</Label>
                      <div className="relative mt-1">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input 
                          placeholder="https://instagram.com/..."
                          defaultValue="https://instagram.com/digitalindonesia"
                          className="border-pink-200 pl-10"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs text-gray-600">Twitter / X</Label>
                      <div className="relative mt-1">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input 
                          placeholder="https://twitter.com/..."
                          className="border-pink-200 pl-10"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs text-gray-600">Facebook</Label>
                      <div className="relative mt-1">
                        <LinkIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input 
                          placeholder="https://facebook.com/..."
                          className="border-pink-200 pl-10"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t border-pink-100">
                  <Button variant="outline">
                    Cancel
                  </Button>
                  <Button 
                    onClick={() => toast.success('Branding & media saved successfully!')}
                    className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                  >
                    Save Changes
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Verification Status Tab */}
          <TabsContent value="verification">
            <Card className="border-pink-100">
              <CardHeader className="border-b border-pink-100">
                <CardTitle className="text-pink-900">Account Verification Status</CardTitle>
                <p className="text-sm text-gray-600 mt-1">View and manage your company verification status</p>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-6">
                  {/* Current Status */}
                  <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Clock className="w-8 h-8 text-yellow-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-yellow-900">Verification Pending</h3>
                          <Badge className="bg-yellow-100 text-yellow-700 border border-yellow-300">
                            In Review
                          </Badge>
                        </div>
                        <p className="text-sm text-yellow-800 mb-4">
                          Thank you for submitting your verification documents. Our team is currently reviewing your information.
                        </p>
                        <div className="bg-white rounded-lg p-4 space-y-2 text-sm">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span>Documents submitted: <strong>January 15, 2025</strong></span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-yellow-600" />
                            <span>Estimated review time: <strong>2-3 business days</strong></span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-blue-600" />
                            <span>We'll notify you via email once the review is complete</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Verification Benefits */}
                  <div>
                    <h3 className="text-pink-900 mb-3">Benefits of Verified Status</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="flex gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-green-900">Verified Badge</p>
                          <p className="text-sm text-green-700">Stand out with a verified checkmark</p>
                        </div>
                      </div>
                      <div className="flex gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-green-900">Higher Trust</p>
                          <p className="text-sm text-green-700">Jobseekers trust verified companies</p>
                        </div>
                      </div>
                      <div className="flex gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-green-900">Priority Listing</p>
                          <p className="text-sm text-green-700">Jobs appear higher in search</p>
                        </div>
                      </div>
                      <div className="flex gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-green-900">Quality Candidates</p>
                          <p className="text-sm text-green-700">Attract more qualified applicants</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Documents Submitted */}
                  <div>
                    <h3 className="text-pink-900 mb-3">Submitted Documents</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-sm">Company Registration Certificate (SIUP)</span>
                        </div>
                        <Badge variant="outline" className="border-green-300 text-green-700">
                          Submitted
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-sm">Tax Identification Number (NPWP)</span>
                        </div>
                        <Badge variant="outline" className="border-green-300 text-green-700">
                          Submitted
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <span className="text-sm">Company Profile Document</span>
                        </div>
                        <Badge variant="outline" className="border-green-300 text-green-700">
                          Submitted
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Help Section */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="text-sm text-blue-900 mb-2">💡 Need Help?</h4>
                    <p className="text-sm text-blue-800 mb-3">
                      If you have questions about the verification process, please contact our support team.
                    </p>
                    <Button 
                      variant="outline"
                      className="border-blue-300 text-blue-600 hover:bg-blue-100"
                    >
                      Contact Support
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <div className="space-y-6">
              {/* Notification Preferences */}
              <Card className="border-pink-100">
                <CardHeader className="border-b border-pink-100">
                  <CardTitle className="text-pink-900">Email Notification Preferences</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Choose which notifications you want to receive</p>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Bell className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <Label>New Application Alerts</Label>
                        <p className="text-sm text-gray-500">Get notified when someone applies to your jobs</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Bell className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <Label>Event Updates</Label>
                        <p className="text-sm text-gray-500">Updates about events you've created</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Bell className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <Label>Article Status Updates</Label>
                        <p className="text-sm text-gray-500">Updates on submitted articles</p>
                      </div>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <Separator />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Bell className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <Label>Platform News & Updates</Label>
                        <p className="text-sm text-gray-500">Important platform announcements</p>
                      </div>
                    </div>
                    <Switch />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-pink-100">
                    <Button variant="outline">
                      Reset to Default
                    </Button>
                    <Button 
                      onClick={() => toast.success('Notification preferences saved!')}
                      className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                    >
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Account Security */}
              <Card className="border-pink-100">
                <CardHeader className="border-b border-pink-100">
                  <CardTitle className="text-pink-900">Account Security</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">Manage your account password and security settings</p>
                </CardHeader>
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="text-pink-900 mb-4">Change Password</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="emp-current-password">Current Password</Label>
                        <Input 
                          id="emp-current-password"
                          type="password"
                          placeholder="••••••••"
                          className="border-pink-200 mt-2"
                        />
                      </div>
                      <div>
                        <Label htmlFor="emp-new-password">New Password</Label>
                        <Input 
                          id="emp-new-password"
                          type="password"
                          placeholder="••••••••"
                          className="border-pink-200 mt-2"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          Must be at least 8 characters with letters and numbers
                        </p>
                      </div>
                      <div>
                        <Label htmlFor="emp-confirm-password">Confirm New Password</Label>
                        <Input 
                          id="emp-confirm-password"
                          type="password"
                          placeholder="••••••••"
                          className="border-pink-200 mt-2"
                        />
                      </div>
                      <Button 
                        onClick={() => toast.success('Password updated successfully!')}
                        className="bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-600 hover:to-fuchsia-700 text-white"
                      >
                        Update Password
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  {/* Team Access (placeholder for future) */}
                  <div>
                    <h3 className="text-pink-900 mb-3">Team Member Access</h3>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                      <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 mb-2">Team member management</p>
                      <p className="text-sm text-gray-500 mb-4">
                        Invite team members to help manage job postings and applications
                      </p>
                      <Button 
                        variant="outline"
                        className="border-pink-300 text-pink-600 hover:bg-pink-50"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Invite Team Member
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function AdminProfile({ user }: { user: User }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-pink-900 mb-6">Admin Profile</h1>

        <Card className="border-pink-100">
          <CardContent className="p-8 space-y-6">
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-400 to-fuchsia-500 rounded-full flex items-center justify-center">
                <UserIcon className="w-12 h-12 text-white" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label>Name</Label>
                <Input 
                  defaultValue={user.name} 
                  disabled
                  className="border-pink-200 mt-2"
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input 
                  defaultValue={user.email} 
                  disabled
                  className="border-pink-200 mt-2"
                />
              </div>
              <div>
                <Label>Role</Label>
                <Input 
                  defaultValue="Administrator" 
                  disabled
                  className="border-pink-200 mt-2"
                />
              </div>
              <div>
                <Label>Status</Label>
                <Input 
                  defaultValue="Active" 
                  disabled
                  className="border-pink-200 mt-2"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
