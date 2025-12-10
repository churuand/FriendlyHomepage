import { useState } from "react";
import { useLocation, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Plus, Trash2, Upload, Calendar as CalendarIcon, ArrowLeft } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import atpLogo from "@assets/image_1764912058849.png";

export default function ApplyInternship() {
  const [location, setLocation] = useLocation();
  const [educations, setEducations] = useState([{ id: 1, school: "", major: "", year: "" }]);
  const [experiences, setExperiences] = useState([{ id: 1, position: "", company: "", duration: "" }]);

  const addEducation = () => {
    setEducations([...educations, { id: Date.now(), school: "", major: "", year: "" }]);
  };

  const removeEducation = (id: number) => {
    if (educations.length > 1) {
      setEducations(educations.filter(edu => edu.id !== id));
    }
  };

  const addExperience = () => {
    setExperiences([...experiences, { id: Date.now(), position: "", company: "", duration: "" }]);
  };

  const removeExperience = (id: number) => {
    if (experiences.length > 1) {
      setExperiences(experiences.filter(exp => exp.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit data
    // For mockup, redirect to success or student portal
    setLocation("/student-portal");
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
            <Link href="/">
              <img src={atpLogo} alt="ATP Global" className="h-12 w-auto object-contain cursor-pointer" />
            </Link>
            <div className="flex items-center gap-4">
                <Link href="/">
                    <Button variant="ghost" className="text-gray-500 hover:text-primary">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                    </Button>
                </Link>
            </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-10 text-center">
            <h1 className="text-4xl font-serif font-bold text-gray-900 mb-4">Internship Application</h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Tell us about yourself, your background, and what you're looking for. We'll help you find the perfect match.
            </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
            {/* Introduction Section */}
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <div className="bg-primary/5 px-8 py-4 border-b border-primary/10">
                    <h2 className="text-xl font-bold text-primary">Introduction</h2>
                </div>
                <CardContent className="p-8">
                    <div className="space-y-4">
                        <Label htmlFor="intro" className="text-base font-medium">
                            Tell us about your background, your study focus, and what you're passionate about *
                        </Label>
                        <Textarea 
                            id="intro" 
                            placeholder="I am a recent graduate with a passion for..." 
                            className="min-h-[120px] bg-gray-50 border-gray-200 focus:bg-white transition-all"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Location Section */}
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <div className="bg-primary/5 px-8 py-4 border-b border-primary/10">
                    <h2 className="text-xl font-bold text-primary">Location</h2>
                </div>
                <CardContent className="p-8">
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="country">Country *</Label>
                            <Input id="country" placeholder="Vietnam" defaultValue="Vietnam" className="bg-gray-50 border-gray-200" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="city">City</Label>
                            <Input id="city" className="bg-gray-50 border-gray-200" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="state">State / Territory</Label>
                            <Input id="state" className="bg-gray-50 border-gray-200" />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Education Background Section */}
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <div className="bg-primary/5 px-8 py-4 border-b border-primary/10 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-primary">Education Background</h2>
                </div>
                <CardContent className="p-8 space-y-6">
                    {educations.map((edu, index) => (
                        <div key={edu.id} className="grid md:grid-cols-12 gap-4 items-end pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                            <div className="md:col-span-4 space-y-2">
                                <Label>School Name</Label>
                                <Input placeholder="University name" className="bg-gray-50 border-gray-200" />
                            </div>
                            <div className="md:col-span-4 space-y-2">
                                <Label>Major/Field of Study</Label>
                                <Input placeholder="e.g. Computer Science" className="bg-gray-50 border-gray-200" />
                            </div>
                            <div className="md:col-span-3 space-y-2">
                                <Label>Academic Year</Label>
                                <Input placeholder="e.g. 2018-2022" className="bg-gray-50 border-gray-200" />
                            </div>
                            <div className="md:col-span-1">
                                {educations.length > 1 && (
                                    <Button type="button" variant="ghost" size="icon" onClick={() => removeEducation(edu.id)} className="text-red-500 hover:text-red-700 hover:bg-red-50">
                                        <Trash2 className="w-5 h-5" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    ))}
                    <Button type="button" variant="outline" onClick={addEducation} className="mt-2 text-primary border-primary/20 hover:bg-primary/5">
                        <Plus className="w-4 h-4 mr-2" /> Add Education
                    </Button>
                </CardContent>
            </Card>

            {/* Experience Section */}
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <div className="bg-primary/5 px-8 py-4 border-b border-primary/10 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-primary">Experience</h2>
                </div>
                <CardContent className="p-8 space-y-6">
                    {experiences.map((exp, index) => (
                        <div key={exp.id} className="grid md:grid-cols-12 gap-4 items-end pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                            <div className="md:col-span-4 space-y-2">
                                <Label>Position</Label>
                                <Input placeholder="Job Title" className="bg-gray-50 border-gray-200" />
                            </div>
                            <div className="md:col-span-4 space-y-2">
                                <Label>Company</Label>
                                <Input placeholder="Company Name" className="bg-gray-50 border-gray-200" />
                            </div>
                            <div className="md:col-span-3 space-y-2">
                                <Label>Duration/Years</Label>
                                <Input placeholder="e.g. 6 months" className="bg-gray-50 border-gray-200" />
                            </div>
                            <div className="md:col-span-1">
                                {experiences.length > 1 && (
                                    <Button type="button" variant="ghost" size="icon" onClick={() => removeExperience(exp.id)} className="text-red-500 hover:text-red-700 hover:bg-red-50">
                                        <Trash2 className="w-5 h-5" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    ))}
                    <Button type="button" variant="outline" onClick={addExperience} className="mt-2 text-primary border-primary/20 hover:bg-primary/5">
                        <Plus className="w-4 h-4 mr-2" /> Add Experience
                    </Button>
                </CardContent>
            </Card>

            {/* Internship Preferences Section */}
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <div className="bg-primary/5 px-8 py-4 border-b border-primary/10">
                    <h2 className="text-xl font-bold text-primary">Internship Preferences</h2>
                </div>
                <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <Label htmlFor="role">Internship Role *</Label>
                            <Input id="role" placeholder="e.g. Accounting" className="bg-gray-50 border-gray-200" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="prefLocation">Preferred Location *</Label>
                            <Input id="prefLocation" placeholder="e.g. Melbourne" className="bg-gray-50 border-gray-200" />
                        </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                         <div className="space-y-2">
                            <Label>Availability From *</Label>
                            <div className="relative">
                                <Input placeholder="dd/mm/yyyy" className="bg-gray-50 border-gray-200 pr-10" />
                                <CalendarIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Availability To *</Label>
                            <div className="relative">
                                <Input placeholder="dd/mm/yyyy" className="bg-gray-50 border-gray-200 pr-10" />
                                <CalendarIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Type of Internship *</Label>
                        <Select>
                            <SelectTrigger className="bg-gray-50 border-gray-200">
                                <SelectValue placeholder="Select Type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="remote">Remote</SelectItem>
                                <SelectItem value="onsite">Onsite</SelectItem>
                                <SelectItem value="hybrid">Hybrid</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

             {/* CV Upload Section */}
             <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <div className="bg-primary/5 px-8 py-4 border-b border-primary/10">
                    <h2 className="text-xl font-bold text-primary">Upload Your CV</h2>
                </div>
                <CardContent className="p-8">
                    <div className="space-y-4">
                        <Label>Please upload your most recent CV or resume for our review *</Label>
                        <div className="flex items-center gap-4">
                            <Button type="button" variant="outline" className="bg-gray-50">Choose file</Button>
                            <span className="text-gray-500 text-sm">No file chosen</span>
                        </div>
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                            <Upload className="w-3 h-3" /> Upload PDF or DOCX file (max 8MB)
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Contact Section */}
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <div className="bg-primary/5 px-8 py-4 border-b border-primary/10">
                    <h2 className="text-xl font-bold text-primary">Contact</h2>
                </div>
                <CardContent className="p-8">
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <Label>LinkedIn</Label>
                            <Input className="bg-gray-50 border-gray-200" />
                        </div>
                        <div className="space-y-2">
                            <Label>Facebook</Label>
                            <Input className="bg-gray-50 border-gray-200" />
                        </div>
                    </div>
                     <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="space-y-2">
                            <Label>Portfolio</Label>
                            <Input className="bg-gray-50 border-gray-200" />
                        </div>
                        <div className="space-y-2">
                            <Label>WhatsApp *</Label>
                            <Input className="bg-gray-50 border-gray-200" />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label>Zalo *</Label>
                        <Input className="bg-gray-50 border-gray-200" />
                    </div>
                </CardContent>
            </Card>

             {/* Final Questions Section */}
             <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <div className="bg-primary/5 px-8 py-4 border-b border-primary/10">
                    <h2 className="text-xl font-bold text-primary">Final Questions</h2>
                </div>
                <CardContent className="p-8 space-y-6">
                    <div className="space-y-2">
                        <Label>What do you hope to gain from this internship? *</Label>
                        <Textarea className="min-h-[100px] bg-gray-50 border-gray-200" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label>When are you available to start? *</Label>
                            <div className="relative">
                                <Input placeholder="dd/mm/yyyy" className="bg-gray-50 border-gray-200 pr-10" />
                                <CalendarIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Are you currently studying in Australia? *</Label>
                            <Select>
                                <SelectTrigger className="bg-gray-50 border-gray-200">
                                    <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="yes">Yes</SelectItem>
                                    <SelectItem value="no">No</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>How did you hear about ATP Intern? *</Label>
                        <Select>
                            <SelectTrigger className="bg-gray-50 border-gray-200">
                                <SelectValue placeholder="Select" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="linkedin">LinkedIn</SelectItem>
                                <SelectItem value="facebook">Facebook</SelectItem>
                                <SelectItem value="friend">Friend</SelectItem>
                                <SelectItem value="search">Search Engine</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="flex items-center space-x-2 pt-2">
                        <Checkbox id="terms" />
                        <label
                            htmlFor="terms"
                            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            I agree to ATP's data policy *
                        </label>
                    </div>
                </CardContent>
            </Card>

             {/* Next Step Box */}
            <div className="bg-sky-50 border border-sky-100 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-sky-900 mb-2">Next Step: Meet with Our Specialist</h3>
                <p className="text-sky-800 mb-6">
                    Before submitting your application, please book a quick call with our team for verification and career guidance.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                    <Button type="button" className="bg-[#4285f4] hover:bg-[#3367d6] text-white px-8 py-6 text-lg rounded-md font-medium">
                        Book a Meeting
                    </Button>
                    <Button type="submit" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-md font-medium">
                        Submit Application
                    </Button>
                </div>
            </div>
        </form>
      </div>
    </div>
  );
}
