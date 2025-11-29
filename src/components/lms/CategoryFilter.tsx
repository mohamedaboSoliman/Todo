import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface Category {
  id: string;
  name: string;
  count?: number;
}

interface CategoryFilterProps {
  categories?: Category[];
  selectedCategory?: string;
  onCategoryChange?: (categoryId: string) => void;
}

const defaultCategories: Category[] = [
  { id: "all", name: "All Courses", count: 1200 },
  { id: "development", name: "Development", count: 450 },
  { id: "design", name: "Design", count: 280 },
  { id: "business", name: "Business", count: 320 },
  { id: "marketing", name: "Marketing", count: 150 },
  { id: "data-science", name: "Data Science", count: 200 },
  { id: "photography", name: "Photography", count: 120 },
];

export default function CategoryFilter({
  categories = defaultCategories,
  selectedCategory = "all",
  onCategoryChange = () => {},
}: CategoryFilterProps) {
  return (
    <div className="bg-white py-6 px-4 sm:px-6 lg:px-8 border-b border-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Browse by Category</h3>
          <Button variant="ghost" size="sm" onClick={() => onCategoryChange("all")}>
            Clear Filters
          </Button>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`
                px-5 py-2.5 rounded-full font-medium transition-all duration-200
                ${
                  selectedCategory === category.id
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md hover:shadow-lg"
                    : "bg-gray-100 text-foreground hover:bg-gray-200 border border-border"
                }
              `}
            >
              <span>{category.name}</span>
              {category.count && (
                <Badge 
                  variant="secondary" 
                  className={`ml-2 ${
                    selectedCategory === category.id 
                      ? "bg-white/20 text-white" 
                      : "bg-white"
                  }`}
                >
                  {category.count}
                </Badge>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
