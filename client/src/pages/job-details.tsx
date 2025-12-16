import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Briefcase, 
  Clock, 
  DollarSign, 
  Calendar, 
  Globe, 
  ArrowLeft, 
  Share2, 
  Flag,
  CheckCircle2,
  Building2,
  ArrowRight
} from "lucide-react";

export default function JobDetails() {
  const [, params] = useRoute("/jobs/:id");
  const jobId = params?.id;

  // Mock data - normally would fetch based on ID
  const job = {
    title: "Software Engineering Intern",
    company: "TechNova Solutions",
    type: "Internship",
    location: "Melbourne, VIC",
    arrangement: "Hybrid",
    posted: "2 days ago",
    salary: "$25 - $30/hr",
    logo: "TN",
    color: "bg-blue-600",
    description: [
      "Collaborate with the engineering team to design, develop, and test software solutions.",
      "Participate in code reviews and contribute to technical discussions.",
      "Assist in debugging and troubleshooting issues in existing applications.",
      "Work with modern technologies including React, Node.js, and cloud services (AWS).",
      "Gain hands-on experience in agile development methodologies."
    ],
    requirements: [
      "Currently pursuing a degree in Computer Science, Software Engineering, or related field.",
      "Strong understanding of JavaScript/TypeScript and web development fundamentals.",
      "Familiarity with React and Node.js is highly desirable.",
      "Basic knowledge of git and version control.",
      "Excellent problem-solving skills and attention to detail.",
      "Australian working rights (Student Visa holders welcome)."
    ],
    hours: "20-24 hours per week (Flexible around university timetable)",
    duration: "12 weeks with possibility of extension",
    benefits: [
      "Mentorship from senior engineers",
      "Flexible working hours",
      "Regular team social events",
      "Opportunity for a graduate role offer"
    ],
    aboutCompany: "TechNova Solutions is a leading software consultancy in Melbourne, specializing in digital transformation for enterprise clients. We pride ourselves on our collaborative culture and commitment to nurturing young talent."
  };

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

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header Section */}
        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
             <div className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl ${job.color} text-white flex items-center justify-center font-bold text-2xl md:text-3xl shrink-0 shadow-sm`}>
                {job.logo}
             </div>
             
             <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                   <div>
                      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                      <div className="flex items-center gap-2 text-lg font-medium text-gray-700">
                         <Building2 className="w-5 h-5 text-gray-400" />
                         {job.company}
                      </div>
                   </div>
                   
                   <div className="flex gap-3 shrink-0">
                      <Button variant="outline" size="icon" className="rounded-full">
                         <Share2 className="w-5 h-5 text-gray-500" />
                      </Button>
                      <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 shadow-lg shadow-primary/20 hidden md:flex">
                         Apply Now
                      </Button>
                   </div>
                </div>
                
                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-2">
                   <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                      <Briefcase className="w-4 h-4 text-primary" />
                      {job.type}
                   </div>
                   <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                      <MapPin className="w-4 h-4 text-primary" />
                      {job.location}
                   </div>
                   <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                      <Globe className="w-4 h-4 text-primary" />
                      {job.arrangement}
                   </div>
                   <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                      <Clock className="w-4 h-4 text-primary" />
                      Posted {job.posted}
                   </div>
                </div>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
           {/* Main Content */}
           <div className="md:col-span-2 space-y-6">
              <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200">
                 <h2 className="text-xl font-bold text-gray-900 mb-4 font-serif">About the role</h2>
                 <ul className="space-y-3 text-gray-600 leading-relaxed">
                    {job.description.map((item, i) => (
                       <li key={i} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                          <span>{item}</span>
                       </li>
                    ))}
                 </ul>
              </section>

              <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200">
                 <h2 className="text-xl font-bold text-gray-900 mb-4 font-serif">Requirements</h2>
                 <ul className="space-y-3 text-gray-600 leading-relaxed">
                    {job.requirements.map((item, i) => (
                       <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                          <span>{item}</span>
                       </li>
                    ))}
                 </ul>
              </section>
              
              <section className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-200">
                 <h2 className="text-xl font-bold text-gray-900 mb-4 font-serif">About the employer</h2>
                 <p className="text-gray-600 leading-relaxed mb-4">
                    {job.aboutCompany}
                 </p>
                 <a href="#" className="text-primary font-medium hover:underline inline-flex items-center gap-1">
                    Visit website <ArrowRight className="w-4 h-4" />
                 </a>
              </section>
           </div>

           {/* Sidebar */}
           <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                 <h3 className="font-bold text-gray-900 mb-4">Job Overview</h3>
                 <div className="space-y-4">
                    <div>
                       <div className="text-sm text-gray-500 mb-1">Salary / Pay</div>
                       <div className="font-medium text-gray-900 flex items-center gap-2">
                          <DollarSign className="w-4 h-4 text-green-600" />
                          {job.salary}
                       </div>
                    </div>
                    <div>
                       <div className="text-sm text-gray-500 mb-1">Duration</div>
                       <div className="font-medium text-gray-900 flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-blue-600" />
                          {job.duration}
                       </div>
                    </div>
                    <div>
                       <div className="text-sm text-gray-500 mb-1">Hours</div>
                       <div className="font-medium text-gray-900 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-orange-600" />
                          {job.hours}
                       </div>
                    </div>
                 </div>
                 
                 <div className="mt-6 pt-6 border-t border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-3 text-sm">Perks & Benefits</h4>
                    <ul className="space-y-2">
                       {job.benefits.map((benefit, i) => (
                          <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                             <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                             {benefit}
                          </li>
                       ))}
                    </ul>
                 </div>
              </div>

              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                 <h3 className="font-bold text-blue-900 mb-2">Safe Job Search</h3>
                 <p className="text-sm text-blue-700 mb-4 leading-relaxed">
                    Always stay safe when applying for jobs. Never share your bank details or pay money to apply.
                 </p>
                 <button className="text-xs font-medium text-gray-500 hover:text-red-600 flex items-center gap-1 transition-colors">
                    <Flag className="w-3 h-3" /> Report this job
                 </button>
              </div>
           </div>
        </div>
      </main>

      {/* Sticky Mobile Apply Button */}
      <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 md:hidden z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
         <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full shadow-lg">
            Apply Now
         </Button>
      </div>
    </div>
  );
}
