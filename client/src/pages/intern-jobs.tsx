import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  Filter,
  ChevronDown,
  Bookmark,
  ArrowRight,
  Globe,
  DollarSign,
  Calendar,
} from "lucide-react";
import { motion } from "framer-motion";

// Mock Data
const JOBS = [
  {
    id: 1,
    title: "Software Engineering Intern",
    company: "TechNova Solutions",
    type: "Internship",
    location: "Melbourne, VIC",
    arrangement: "Hybrid",
    summary:
      "Join our engineering team to build scalable web applications. You will work with React, Node.js, and cloud technologies.",
    posted: "2 days ago",
    salary: "Paid ($25 - $30/hr)",
    category: "Data & Tech",
    tags: ["React", "Node.js", "Cloud"],
    logo: "TN",
    color: "bg-blue-600",
  },
  {
    id: 2,
    title: "Marketing Coordinator (Casual)",
    company: "GreenLeaf Organics",
    type: "Casual",
    location: "Sydney, NSW",
    arrangement: "On-site",
    summary:
      "We are looking for a creative marketing student to help manage our social media channels and assist with event planning.",
    posted: "5 hours ago",
    salary: "Award Rates",
    category: "Marketing",
    tags: ["Social Media", "Events", "Content Creation"],
    logo: "GL",
    color: "bg-green-600",
  },
  {
    id: 3,
    title: "Data Analyst Graduate Program",
    company: "Apex Financial",
    type: "Graduate",
    location: "Brisbane, QLD",
    arrangement: "On-site",
    summary:
      "Start your career in data analytics. You will learn to interpret complex datasets and provide actionable insights for our clients.",
    posted: "1 week ago",
    salary: "$65k - $75k + Super",
    category: "Data & Tech",
    tags: ["SQL", "Python", "Tableau"],
    logo: "AF",
    color: "bg-indigo-600",
  },
  {
    id: 4,
    title: "Barista / Front of House",
    company: "The Daily Grind",
    type: "Casual",
    location: "Melbourne, VIC",
    arrangement: "On-site",
    summary:
      "Experienced barista needed for a busy CBD cafe. Must be able to handle high volume coffee orders and provide excellent service.",
    posted: "Yesterday",
    salary: "Award Rates + Tips",
    category: "Hospitality",
    tags: ["Customer Service", "Coffee", "Teamwork"],
    logo: "DG",
    color: "bg-amber-700",
  },
  {
    id: 5,
    title: "Admin Assistant",
    company: "City Legal Group",
    type: "Part time",
    location: "Perth, WA",
    arrangement: "On-site",
    summary:
      "Support our legal team with administrative tasks, file management, and client communications. Great for law students.",
    posted: "3 days ago",
    salary: "$30/hr",
    category: "Admin",
    tags: ["Administration", "Legal", "Organization"],
    logo: "CL",
    color: "bg-slate-700",
  },
  {
    id: 6,
    title: "UX/UI Design Intern",
    company: "Creative Pulse",
    type: "Internship",
    location: "Remote",
    arrangement: "Remote",
    summary:
      "Assist in designing user-centered interfaces for mobile and web apps. Work closely with our senior designers and product team.",
    posted: "4 days ago",
    salary: "Unpaid (Academic Credit)",
    category: "Data & Tech",
    tags: ["Figma", "Prototyping", "User Research"],
    logo: "CP",
    color: "bg-purple-600",
  },
];

export default function InternJobs() {
  const [selectedType, setSelectedType] = useState("All");

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      {/* Navigation - Reusing standard nav style */}
      <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <span className="text-2xl font-serif font-bold text-primary tracking-tight">
                ATP Global.
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-gray-600">
            <Link href="/intern-jobs">
              <a className="text-primary font-semibold">Find a job</a>
            </Link>
            <Link href="/employer/post-job">
              <a className="hover:text-primary transition-colors">
                Post a job (Employers)
              </a>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-gray-600 hover:text-primary">
                Log in
              </Button>
            </Link>
            <Link href="/login">
              <Button className="rounded-full bg-primary text-white hover:bg-primary/90 px-6">
                Sign up
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200 py-12 md:py-16">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4">
            Student jobs & internships in Australia
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Find internships and casual roles, or post jobs to hire students.
          </p>

          {/* Search Bar */}
          <div className="bg-white p-2 rounded-2xl shadow-lg border border-gray-100 flex flex-col md:flex-row gap-2 max-w-4xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Job title, company, or keywords"
                className="pl-10 h-12 border-0 bg-transparent focus-visible:ring-0 text-base"
              />
            </div>
            <div className="h-px md:h-12 w-full md:w-px bg-gray-200 my-2 md:my-0" />
            <div className="w-full md:w-64">
              <Select>
                <SelectTrigger className="h-12 border-0 bg-transparent focus:ring-0 text-base text-gray-600 font-normal">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    <SelectValue placeholder="Australia" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="au">Australia</SelectItem>
                  <SelectItem value="mel">Melbourne</SelectItem>
                  <SelectItem value="syd">Sydney</SelectItem>
                  <SelectItem value="bris">Brisbane</SelectItem>
                  <SelectItem value="perth">Perth</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="h-px md:h-12 w-full md:w-px bg-gray-200 my-2 md:my-0" />
            <div className="w-full md:w-48">
              <Select>
                <SelectTrigger className="h-12 border-0 bg-transparent focus:ring-0 text-base text-gray-600 font-normal">
                  <div className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-gray-400" />
                    <SelectValue placeholder="Job type" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                  <SelectItem value="casual">Casual / Part-time</SelectItem>
                  <SelectItem value="fulltime">Full-time</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="h-12 px-8 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium text-base shadow-md">
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column: Filter Panel */}
          <aside className="w-full lg:w-72 shrink-0 space-y-8">
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900 flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Filters
                </h3>
                <button className="text-sm text-primary hover:underline">
                  Reset
                </button>
              </div>

              {/* Job Type Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Job Type</h4>
                <div className="space-y-2">
                  {["All", "Internship", "Casual & Part time", "Graduate"].map(
                    (type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox id={`type-${type}`} />
                        <label
                          htmlFor={`type-${type}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-600"
                        >
                          {type}
                        </label>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Category</h4>
                <div className="space-y-2">
                  {[
                    "Data & Tech",
                    "Marketing",
                    "Hospitality",
                    "Retail",
                    "Admin",
                    "Other",
                  ].map((cat) => (
                    <div key={cat} className="flex items-center space-x-2">
                      <Checkbox id={`cat-${cat}`} />
                      <label
                        htmlFor={`cat-${cat}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-600"
                      >
                        {cat}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Location Filter */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Location</h4>
                <Select>
                  <SelectTrigger className="w-full bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Select State" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vic">Victoria</SelectItem>
                    <SelectItem value="nsw">New South Wales</SelectItem>
                    <SelectItem value="qld">Queensland</SelectItem>
                    <SelectItem value="wa">Western Australia</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Work Arrangement */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">
                  Work Arrangement
                </h4>
                <div className="space-y-2">
                  {["On-site", "Hybrid", "Remote"].map((mode) => (
                    <div key={mode} className="flex items-center space-x-2">
                      <Checkbox id={`mode-${mode}`} />
                      <label
                        htmlFor={`mode-${mode}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-600"
                      >
                        {mode}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

               {/* Date Posted */}
               <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">
                  Date Posted
                </h4>
                <div className="space-y-2">
                  {["Last 24 hours", "Last 7 days", "Last 30 days"].map((date) => (
                    <div key={date} className="flex items-center space-x-2">
                      <Checkbox id={`date-${date}`} />
                      <label
                        htmlFor={`date-${date}`}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-600"
                      >
                        {date}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Job Results */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                Found {JOBS.length} results
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">Sort by:</span>
                <Select defaultValue="relevance">
                  <SelectTrigger className="w-[140px] h-9 bg-white border-gray-200">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="salary">Salary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4">
              {JOBS.map((job) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="hover:shadow-md transition-shadow border-gray-200 overflow-hidden group">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                        {/* Company Logo */}
                        <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl ${job.color} text-white flex items-center justify-center font-bold text-lg md:text-xl shrink-0 shadow-sm`}>
                          {job.logo}
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 mb-2">
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <h3 className="text-lg md:text-xl font-bold text-gray-900 group-hover:text-primary transition-colors cursor-pointer">
                                  {job.title}
                                </h3>
                                <Badge variant="secondary" className="bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-100">
                                  {job.type}
                                </Badge>
                              </div>
                              <div className="text-sm font-medium text-gray-600 mb-1">
                                {job.company}
                              </div>
                            </div>
                            
                            <Button variant="ghost" size="icon" className="text-gray-400 hover:text-primary -mr-2 hidden md:flex">
                                <Bookmark className="w-5 h-5" />
                            </Button>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 mb-3">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              {job.location}
                            </div>
                            <div className="flex items-center gap-1">
                              <Globe className="w-4 h-4" />
                              {job.arrangement}
                            </div>
                             <div className="flex items-center gap-1">
                              <DollarSign className="w-4 h-4" />
                              {job.salary}
                            </div>
                             <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {job.posted}
                            </div>
                          </div>

                          <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">
                            {job.summary}
                          </p>
                          
                          <div className="flex items-center justify-between mt-4">
                             <div className="flex flex-wrap gap-2">
                                {job.tags.map(tag => (
                                    <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md font-medium">
                                        {tag}
                                    </span>
                                ))}
                             </div>
                             
                             <div className="flex items-center gap-3 md:hidden">
                                 <Button variant="ghost" size="sm" className="text-gray-500">
                                     Save
                                 </Button>
                                 <Link href={`/jobs/${job.id}`}>
                                    <Button size="sm">View Details</Button>
                                 </Link>
                             </div>
                          </div>
                        </div>
                        
                        <div className="hidden md:flex flex-col items-end justify-between shrink-0 pl-4 border-l border-gray-100 min-w-[140px]">
                           <div className="text-xs text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded">
                               {job.category}
                           </div>
                           <Link href={`/jobs/${job.id}`}>
                             <Button className="w-full bg-primary hover:bg-primary/90">
                                 View Details
                             </Button>
                           </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              
              <div className="flex justify-center mt-8">
                  <Button variant="outline" className="min-w-[200px]">Load More Jobs</Button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
