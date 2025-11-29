import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeroSectionProps {
  onSearch?: (query: string) => void;
  onBrowseCourses?: () => void;
  onStartLearning?: () => void;
}

export default function HeroSection({
  onSearch = () => {},
  onBrowseCourses = () => {},
  onStartLearning = () => {},
}: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: "1s" }}></div>
      
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white shadow-sm border border-border mb-6">
            <span className="text-sm font-medium bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              🎓 Join 50,000+ Students Learning Online
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Unlock Your Potential with
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Expert-Led Courses
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
            Learn from industry experts, gain practical skills, and advance your career with our comprehensive online courses.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative flex items-center">
              <Search className="absolute left-4 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for courses, skills, or topics..."
                className="pl-12 pr-4 py-6 text-base rounded-full shadow-lg border-2 focus:border-blue-500 transition-all"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    onSearch((e.target as HTMLInputElement).value);
                  }
                }}
              />
              <Button 
                className="absolute right-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6"
                onClick={() => {
                  const input = document.querySelector('input[type="text"]') as HTMLInputElement;
                  onSearch(input?.value || "");
                }}
              >
                Search
              </Button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
              onClick={onBrowseCourses}
            >
              Browse Courses
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 px-8 py-6 text-lg rounded-full hover:bg-white hover:shadow-lg transition-all"
              onClick={onStartLearning}
            >
              Start Learning Free
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-2xl">⭐</span>
              <span>4.8/5 Average Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📚</span>
              <span>1,000+ Courses</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🎓</span>
              <span>Expert Instructors</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
