import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Loader from "./Components/Loader/Loader.tsx";
import { CardPlacehoderSkeleton } from "./Components/CardPlacehodel/CardPlaceholderSkeleton.tsx";
import CourseSection from "./Components/Courses/CourseSection.tsx";
import Navbar from "./Components/Navbar/Navbar.tsx";
import Footer from "./Components/Footer/Footer";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Loader />} />
        <Route
          path="/Home"
          element={
            <>
              <Navbar />
              <App />
              <Footer />
            </>
          }
        />
        <Route
          path="/skeleton"
          element={
            <>
              {" "}
              <Navbar />
              <CardPlacehoderSkeleton />
              <Footer />
            </>
          }
        />
        <Route
          path="/AllCourses"
          element={
            <>
              <Navbar />
              <CourseSection />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
    {/* <App /> */}
  </StrictMode>
);
