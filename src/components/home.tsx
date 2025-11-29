import { useState } from "react";
import Navbar from "./lms/Navbar";
import HeroSection from "./lms/HeroSection";
import StatsSection from "./lms/StatsSection";
import CategoryFilter from "./lms/CategoryFilter";
import CourseGrid from "./lms/CourseGrid";
import Footer from "./lms/Footer";

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cartCount, setCartCount] = useState(0);

  const handleSearch = (query: string) => {
    console.log("Searching for:", query);
    // Implement search logic
  };

  const handleBrowseCourses = () => {
    const coursesSection = document.getElementById("courses");
    coursesSection?.scrollIntoView({ behavior: "smooth" });
  };

  const handleStartLearning = () => {
    console.log("Start learning clicked");
    // Implement navigation to signup/dashboard
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    console.log("Category changed to:", categoryId);
    // Implement filtering logic
  };

  const handleCourseClick = (courseId: string) => {
    console.log("Course clicked:", courseId);
    // Implement navigation to course detail page
  };

  const handleAddToCart = (courseId: string) => {
    setCartCount(prev => prev + 1);
    console.log("Added to cart:", courseId);
    // Implement add to cart logic
  };

  const handleNavigate = (section: string) => {
    console.log("Navigate to:", section);
    // Implement navigation logic
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar 
        cartItemCount={cartCount}
        isLoggedIn={true}
        onNavigate={handleNavigate}
      />
      
      <HeroSection
        onSearch={handleSearch}
        onBrowseCourses={handleBrowseCourses}
        onStartLearning={handleStartLearning}
      />
      
      <StatsSection />
      
      <div id="courses">
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        
        <CourseGrid
          onCourseClick={handleCourseClick}
          onAddToCart={handleAddToCart}
        />
      </div>

      <Footer />
    </div>
  );
}

export default Home;
