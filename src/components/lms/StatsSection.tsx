import { useEffect, useState } from "react";
import { Users, BookOpen, Award } from "lucide-react";

interface StatItemProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
}

function StatItem({ icon, value, label, suffix = "" }: StatItemProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-border">
      <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-4 rounded-full mb-4">
        {icon}
      </div>
      <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-muted-foreground font-medium">{label}</div>
    </div>
  );
}

interface StatsSectionProps {
  studentsEnrolled?: number;
  coursesAvailable?: number;
  instructorCount?: number;
}

export default function StatsSection({
  studentsEnrolled = 50000,
  coursesAvailable = 1200,
  instructorCount = 350,
}: StatsSectionProps) {
  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Join Our Growing Community
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thousands of students are already learning and growing their skills with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <StatItem
            icon={<Users className="h-8 w-8 text-blue-600" />}
            value={studentsEnrolled}
            label="Students Enrolled"
            suffix="+"
          />
          <StatItem
            icon={<BookOpen className="h-8 w-8 text-purple-600" />}
            value={coursesAvailable}
            label="Courses Available"
            suffix="+"
          />
          <StatItem
            icon={<Award className="h-8 w-8 text-pink-600" />}
            value={instructorCount}
            label="Expert Instructors"
            suffix="+"
          />
        </div>
      </div>
    </section>
  );
}
