import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import TodoApp from "./components/todo/TodoApp";
import NotionLayout from "./components/notion/NotionLayout";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<NotionLayout />} />
          <Route path="/notion" element={<NotionLayout />} />
          <Route path="/lms" element={<Home />} />
          <Route path="/todo" element={<TodoApp />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;
