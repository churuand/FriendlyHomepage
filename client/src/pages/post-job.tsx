import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
    Briefcase, 
    ArrowLeft, 
    CheckCircle2, 
    Upload, 
    Building2,
    DollarSign,
    Globe
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PostJob() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Mock state
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleLogin = () => setIsLoggedIn(true);

  const handleSubmit = () => {
      setIsSubmitted(true);
      window.scrollTo(0, 0);
  };

  if (isSubmitted) {
      return (
        <div className="min-h-screen bg-gray-50 font-sans flex items-center justify-center p-4">
             <Card className="max-w-md w-full text-center p-8 rounded-3xl shadow-xl">
                 <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                     <CheckCircle2 className="w-10 h-10" />
                 </div>
                 <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Thanks for posting!</h2>
                 <p className="text-gray-600 mb-8 leading-relaxed">
                     An ATP team member will review and approve your job post within 24 hours before it goes live. You will receive an email update shortly.
                 </p>
                 <div className="space-y-3">
                    <Link href="/intern-jobs">
                        <Button className="w-full rounded-full h-12 text-lg">
                            Return to Job Board
                        </Button>
                    </Link>
                    <Link href="/">
                        <Button variant="ghost" className="w-full rounded-full">
                            Back to Home
                        </Button>
                    </Link>
                 </div>
             </Card>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <span className="text-2xl font-serif font-bold text-primary tracking-tight">
                ATP Global.
              </span>
            </div>
          </Link>
          
          <div className="flex items-center gap-4">
             <Link href="/intern-jobs">
              <Button variant="ghost" size="sm" className="text-gray-600">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to Jobs
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">Post a Job</h1>
            <p className="text-gray-600 max-w-xl mx-auto">
                Connect with thousands of motivated students and graduates. All posts are reviewed by ATP staff to ensure quality matches.
            </p>
        </div>

        {!isLoggedIn ? (
            <Card className="max-w-md mx-auto rounded-3xl shadow-lg border-0 overflow-hidden">
                <div className="bg-primary/5 p-8 text-center border-b border-primary/10">
                    <Building2 className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Employer Login</h2>
                    <p className="text-sm text-gray-600">Please log in or create an account to post jobs.</p>
                </div>
                <CardContent className="p-8 space-y-4">
                    <div className="space-y-2">
                        <Label>Email Address</Label>
                        <Input placeholder="name@company.com" className="h-11 bg-gray-50" />
                    </div>
                    <div className="space-y-2">
                         <div className="flex justify-between">
                            <Label>Password</Label>
                            <a href="#" className="text-xs text-primary hover:underline">Forgot?</a>
                         </div>
                        <Input type="password" placeholder="••••••••" className="h-11 bg-gray-50" />
                    </div>
                    <Button onClick={handleLogin} className="w-full h-12 rounded-xl text-lg mt-2">
                        Log In
                    </Button>
                    <div className="relative my-6">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-gray-100" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-gray-400">Or</span>
                        </div>
                    </div>
                    <Button variant="outline" onClick={handleLogin} className="w-full h-12 rounded-xl border-gray-200 hover:bg-gray-50 hover:text-gray-900">
                        Create Employer Account
                    </Button>
                </CardContent>
            </Card>
        ) : (
            <Card className="rounded-3xl shadow-lg border-0 overflow-hidden">
                <div className="h-2 bg-gray-100 w-full">
                    <motion.div 
                        className="h-full bg-primary" 
                        initial={{ width: "33%" }}
                        animate={{ width: step === 1 ? "33%" : step === 2 ? "66%" : "100%" }}
                    />
                </div>
                
                <CardHeader className="px-8 pt-8 pb-4">
                    <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-gray-500 font-normal">Step {step} of 3</Badge>
                        <span className="text-sm text-gray-400">
                            {step === 1 ? "Company & Role" : step === 2 ? "Details & Requirements" : "Review & Submit"}
                        </span>
                    </div>
                    <CardTitle className="text-2xl font-serif">
                         {step === 1 && "Basic Information"}
                         {step === 2 && "The Details"}
                         {step === 3 && "Review & Submit"}
                    </CardTitle>
                </CardHeader>

                <CardContent className="p-8 pt-2 space-y-6">
                    {step === 1 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                            <div className="space-y-4">
                                <h3 className="font-bold text-gray-900 flex items-center gap-2 border-b pb-2">
                                    <Building2 className="w-4 h-4 text-primary" /> Company Info
                                </h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Company Name</Label>
                                        <Input placeholder="e.g. Acme Corp" className="bg-gray-50 h-11" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Website</Label>
                                        <Input placeholder="https://" className="bg-gray-50 h-11" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Industry</Label>
                                    <Select>
                                        <SelectTrigger className="bg-gray-50 h-11">
                                            <SelectValue placeholder="Select industry" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="tech">Technology</SelectItem>
                                            <SelectItem value="finance">Finance</SelectItem>
                                            <SelectItem value="retail">Retail</SelectItem>
                                            <SelectItem value="health">Healthcare</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Company Logo</Label>
                                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer">
                                        <Upload className="w-8 h-8 text-gray-300 mb-2" />
                                        <span className="text-sm text-gray-500">Click to upload or drag and drop</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 pt-4">
                                <h3 className="font-bold text-gray-900 flex items-center gap-2 border-b pb-2">
                                    <Briefcase className="w-4 h-4 text-primary" /> Role Info
                                </h3>
                                <div className="space-y-2">
                                    <Label>Job Title</Label>
                                    <Input placeholder="e.g. Marketing Intern" className="bg-gray-50 h-11" />
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Job Type</Label>
                                        <Select>
                                            <SelectTrigger className="bg-gray-50 h-11">
                                                <SelectValue placeholder="Select type" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="internship">Internship</SelectItem>
                                                <SelectItem value="casual">Casual / Part-time</SelectItem>
                                                <SelectItem value="grad">Graduate Program</SelectItem>
                                                <SelectItem value="fulltime">Full-time</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Category</Label>
                                        <Select>
                                            <SelectTrigger className="bg-gray-50 h-11">
                                                <SelectValue placeholder="Select category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="tech">Data & Tech</SelectItem>
                                                <SelectItem value="marketing">Marketing</SelectItem>
                                                <SelectItem value="business">Business / Admin</SelectItem>
                                                <SelectItem value="hospitality">Hospitality</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label>Location</Label>
                                    <div className="grid md:grid-cols-3 gap-4">
                                         <Select>
                                            <SelectTrigger className="bg-gray-50 h-11">
                                                <SelectValue placeholder="Country" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="au">Australia</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <Select>
                                            <SelectTrigger className="bg-gray-50 h-11">
                                                <SelectValue placeholder="City" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="mel">Melbourne</SelectItem>
                                                <SelectItem value="syd">Sydney</SelectItem>
                                                <SelectItem value="bris">Brisbane</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <div className="flex items-center space-x-2 h-11 px-1">
                                            <Checkbox id="remote" />
                                            <label htmlFor="remote" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                                Remote allowed
                                            </label>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                         <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                             <div className="space-y-4">
                                 <h3 className="font-bold text-gray-900 flex items-center gap-2 border-b pb-2">
                                     <Globe className="w-4 h-4 text-primary" /> Work Details
                                 </h3>
                                 <div className="grid md:grid-cols-2 gap-4">
                                     <div className="space-y-2">
                                         <Label>Hours per week</Label>
                                         <Input placeholder="e.g. 20 hours" className="bg-gray-50 h-11" />
                                     </div>
                                     <div className="space-y-2">
                                         <Label>Contract Length</Label>
                                         <Input placeholder="e.g. 12 weeks / Ongoing" className="bg-gray-50 h-11" />
                                     </div>
                                 </div>
                                 <div className="space-y-2">
                                     <Label>Work Arrangement</Label>
                                     <RadioGroup defaultValue="onsite" className="flex gap-4">
                                         <div className="flex items-center space-x-2">
                                             <RadioGroupItem value="onsite" id="onsite" />
                                             <Label htmlFor="onsite" className="font-normal">On-site</Label>
                                         </div>
                                         <div className="flex items-center space-x-2">
                                             <RadioGroupItem value="hybrid" id="hybrid" />
                                             <Label htmlFor="hybrid" className="font-normal">Hybrid</Label>
                                         </div>
                                         <div className="flex items-center space-x-2">
                                             <RadioGroupItem value="remote" id="remote" />
                                             <Label htmlFor="remote" className="font-normal">Remote</Label>
                                         </div>
                                     </RadioGroup>
                                 </div>
                             </div>

                             <div className="space-y-4 pt-4">
                                 <h3 className="font-bold text-gray-900 flex items-center gap-2 border-b pb-2">
                                     <CheckCircle2 className="w-4 h-4 text-primary" /> Requirements
                                 </h3>
                                 <div className="space-y-2">
                                     <Label>Key Responsibilities</Label>
                                     <Textarea placeholder="List the main tasks and duties..." className="bg-gray-50 min-h-[100px]" />
                                     <p className="text-xs text-gray-500">Tip: Use bullet points for readability.</p>
                                 </div>
                                 <div className="space-y-2">
                                     <Label>Required Skills & Qualifications</Label>
                                     <Textarea placeholder="e.g. Studying Computer Science, Proficient in Excel..." className="bg-gray-50 min-h-[100px]" />
                                 </div>
                                 <div className="space-y-2">
                                     <Label>Visa / Work Rights Note (Optional)</Label>
                                     <Input placeholder="e.g. Must have full working rights" className="bg-gray-50 h-11" />
                                 </div>
                             </div>

                             <div className="space-y-4 pt-4">
                                 <h3 className="font-bold text-gray-900 flex items-center gap-2 border-b pb-2">
                                     <DollarSign className="w-4 h-4 text-primary" /> Compensation
                                 </h3>
                                 <div className="space-y-4">
                                     <RadioGroup defaultValue="paid" className="flex flex-col gap-2">
                                         <div className="flex items-center space-x-2">
                                             <RadioGroupItem value="paid" id="paid" />
                                             <Label htmlFor="paid" className="font-normal">Paid</Label>
                                         </div>
                                         <div className="flex items-center space-x-2">
                                             <RadioGroupItem value="unpaid" id="unpaid" />
                                             <Label htmlFor="unpaid" className="font-normal">Unpaid (Internship)</Label>
                                         </div>
                                     </RadioGroup>
                                     <div className="space-y-2">
                                         <Label>Salary / Rate / Stipend</Label>
                                         <Input placeholder="e.g. $30/hr or Award Rates" className="bg-gray-50 h-11" />
                                         <p className="text-xs text-gray-500">
                                            For casual roles, ensure rates comply with Fair Work Australia. 
                                            <a href="#" className="text-primary hover:underline ml-1">Learn more</a>
                                         </p>
                                     </div>
                                 </div>
                             </div>
                         </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-6 animate-in slide-in-from-right-4 duration-300 text-center py-8">
                             <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                                 <CheckCircle2 className="w-8 h-8" />
                             </div>
                             <h3 className="text-2xl font-bold text-gray-900">Almost Done!</h3>
                             <p className="text-gray-600 max-w-md mx-auto">
                                 Please review your job post details. Once submitted, our team will check it for quality assurance before publishing it to the student board.
                             </p>
                             
                             <div className="bg-gray-50 rounded-xl p-6 text-left max-w-lg mx-auto border border-gray-100 mt-6">
                                 <h4 className="font-bold text-gray-900 mb-2">Application Settings</h4>
                                 <div className="space-y-4">
                                     <div className="space-y-2">
                                        <Label>How should students apply?</Label>
                                        <RadioGroup defaultValue="internal" className="flex flex-col gap-2">
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="internal" id="app-internal" />
                                                <Label htmlFor="app-internal" className="font-normal">Via ATP Global (Recommended)</Label>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <RadioGroupItem value="external" id="app-external" />
                                                <Label htmlFor="app-external" className="font-normal">External URL</Label>
                                            </div>
                                        </RadioGroup>
                                     </div>
                                 </div>
                             </div>
                        </div>
                    )}
                </CardContent>

                <CardFooter className="p-8 border-t border-gray-100 flex justify-between bg-gray-50/50">
                    <Button 
                        variant="ghost" 
                        onClick={() => setStep(step > 1 ? step - 1 : 1)}
                        disabled={step === 1}
                        className={step === 1 ? "invisible" : ""}
                    >
                        Back
                    </Button>
                    
                    {step < 3 ? (
                        <Button onClick={() => setStep(step + 1)} className="px-8 rounded-full">
                            Next Step
                        </Button>
                    ) : (
                        <Button onClick={handleSubmit} className="px-8 rounded-full bg-green-600 hover:bg-green-700">
                            Submit for Approval
                        </Button>
                    )}
                </CardFooter>
            </Card>
        )}
      </main>
    </div>
  );
}
