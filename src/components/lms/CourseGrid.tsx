import CourseCard, { Course } from "./CourseCard";

interface CourseGridProps {
  courses?: Course[];
  onCourseClick?: (courseId: string) => void;
  onAddToCart?: (courseId: string) => void;
}

const defaultCourses: Course[] = [
  {
    id: "1",
    title: "Complete Web Development Bootcamp 2024",
    instructor: "Sarah Johnson",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    rating: 4.8,
    reviewCount: 12453,
    price: 49.99,
    originalPrice: 199.99,
    duration: "42 hours",
    students: 45230,
    level: "Beginner",
    category: "Development",
  },
  {
    id: "2",
    title: "Advanced React & TypeScript Masterclass",
    instructor: "Michael Chen",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    rating: 4.9,
    reviewCount: 8921,
    price: 59.99,
    originalPrice: 179.99,
    duration: "38 hours",
    students: 32100,
    level: "Advanced",
    category: "Development",
  },
  {
    id: "3",
    title: "UI/UX Design Fundamentals",
    instructor: "Emma Williams",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    rating: 4.7,
    reviewCount: 6543,
    price: 39.99,
    originalPrice: 149.99,
    duration: "28 hours",
    students: 28450,
    level: "Beginner",
    category: "Design",
  },
  {
    id: "4",
    title: "Data Science & Machine Learning A-Z",
    instructor: "Dr. James Anderson",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    rating: 4.8,
    reviewCount: 15234,
    price: 69.99,
    originalPrice: 249.99,
    duration: "56 hours",
    students: 52340,
    level: "Intermediate",
    category: "Data Science",
  },
  {
    id: "5",
    title: "Digital Marketing Mastery 2024",
    instructor: "Lisa Martinez",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    rating: 4.6,
    reviewCount: 4321,
    price: 44.99,
    originalPrice: 159.99,
    duration: "32 hours",
    students: 18920,
    level: "Beginner",
    category: "Marketing",
  },
  {
    id: "6",
    title: "Business Strategy & Leadership",
    instructor: "Robert Taylor",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    rating: 4.7,
    reviewCount: 7654,
    price: 54.99,
    originalPrice: 189.99,
    duration: "35 hours",
    students: 24560,
    level: "Intermediate",
    category: "Business",
  },
  {
    id: "7",
    title: "Professional Photography Course",
    instructor: "David Kim",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    thumbnail: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80",
    rating: 4.9,
    reviewCount: 3210,
    price: 34.99,
    originalPrice: 129.99,
    duration: "24 hours",
    students: 12340,
    level: "Beginner",
    category: "Photography",
  },
  {
    id: "8",
    title: "Full Stack JavaScript Development",
    instructor: "Alex Rodriguez",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    rating: 4.8,
    reviewCount: 9876,
    price: 64.99,
    originalPrice: 219.99,
    duration: "48 hours",
    students: 38920,
    level: "Intermediate",
    category: "Development",
  },
  {
    id: "9",
    title: "Graphic Design Masterclass",
    instructor: "Sophie Brown",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sophie",
    thumbnail: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&q=80",
    rating: 4.7,
    reviewCount: 5432,
    price: 42.99,
    originalPrice: 169.99,
    duration: "30 hours",
    students: 21450,
    level: "Beginner",
    category: "Design",
  },
];

export default function CourseGrid({
  courses = defaultCourses,
  onCourseClick = () => {},
  onAddToCart = () => {},
}: CourseGridProps) {
  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Popular Courses
            </h2>
            <p className="text-muted-foreground">
              Explore our most popular courses and start learning today
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onCourseClick={onCourseClick}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
