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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function PostJob() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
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
          <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">
            Job Posted!
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Your job has been successfully posted and is now live for students to apply.
          </p>
          <div className="space-y-3">
            <Link href="/intern-jobs">
              <Button className="w-full rounded-full h-12 text-lg">
                View Job Board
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

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">
            Post a Job
          </h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            Reach thousands of students instantly. No account required.
          </p>
        </div>

        <Card className="rounded-3xl shadow-lg border-0 overflow-hidden">
          <CardHeader className="px-8 pt-8 pb-4">
            <CardTitle className="text-2xl font-serif">Job Details</CardTitle>
          </CardHeader>

          <CardContent className="p-8 pt-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title</Label>
                <Input
                  id="title"
                  placeholder="e.g. Kitchen Hand"
                  className="bg-gray-50 h-11"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">Company Name</Label>
                <Input
                  id="company"
                  placeholder="e.g. Taiwan Village"
                  className="bg-gray-50 h-11"
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g. Melbourne, VIC"
                    className="bg-gray-50 h-11"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Job Type</Label>
                  <Select required>
                    <SelectTrigger className="bg-gray-50 h-11">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fulltime">Full time</SelectItem>
                      <SelectItem value="parttime">Part time</SelectItem>
                      <SelectItem value="casual">Casual</SelectItem>
                      <SelectItem value="internship">Internship</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="requirements">Description / Requirements</Label>
                <Textarea
                  id="requirements"
                  placeholder="- Flexible hours available&#10;- 1 year of relevant work experience&#10;- Have PR&#10;- Teamwork"
                  className="bg-gray-50 min-h-[200px] leading-relaxed"
                  required
                />
                <p className="text-xs text-gray-500">
                  Use bullet points for readability.
                </p>
              </div>

              <Button
                type="submit"
                className="w-full h-12 rounded-xl text-lg font-medium bg-primary hover:bg-primary/90 mt-4"
              >
                Post Job
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
