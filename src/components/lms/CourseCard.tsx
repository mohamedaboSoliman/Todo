import { Star, Clock, Users, BookOpen } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorAvatar?: string;
  thumbnail: string;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  duration: string;
  students: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
}

interface CourseCardProps {
  course: Course;
  onCourseClick?: (courseId: string) => void;
  onAddToCart?: (courseId: string) => void;
}

export default function CourseCard({
  course,
  onCourseClick = () => {},
  onAddToCart = () => {},
}: CourseCardProps) {
  const discount = course.originalPrice
    ? Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)
    : 0;

  return (
    <Card 
      className="group cursor-pointer overflow-hidden border border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-white"
      onClick={() => onCourseClick(course.id)}
    >
      {/* Thumbnail */}
      <div className="relative overflow-hidden aspect-video">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {discount > 0 && (
          <Badge className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white">
            {discount}% OFF
          </Badge>
        )}
        <Badge className="absolute top-3 left-3 bg-white/90 text-foreground">
          {course.level}
        </Badge>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <Button 
            className="w-full bg-white text-foreground hover:bg-gray-100"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(course.id);
            }}
          >
            Add to Cart
          </Button>
        </div>
      </div>

      <CardContent className="p-4">
        {/* Category Badge */}
        <Badge variant="secondary" className="mb-2">
          {course.category}
        </Badge>

        {/* Title */}
        <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {course.title}
        </h3>

        {/* Instructor */}
        <div className="flex items-center gap-2 mb-3">
          <Avatar className="h-6 w-6">
            <AvatarImage src={course.instructorAvatar} />
            <AvatarFallback className="text-xs bg-gradient-to-br from-blue-600 to-purple-600 text-white">
              {course.instructor.split(" ").map(n => n[0]).join("")}
            </AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">{course.instructor}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <span className="font-bold text-foreground">{course.rating}</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(course.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
          </div>
          <span className="text-sm text-muted-foreground">({course.reviewCount.toLocaleString()})</span>
        </div>

        {/* Course Info */}
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{course.students.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="h-4 w-4" />
            <span>{course.level}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            ${course.price}
          </span>
          {course.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${course.originalPrice}
            </span>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
