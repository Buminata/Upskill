import CourseSuggestion from "./Components/Course Suggestion/CourseSuggestion";
import Courses from "./Components/Courses/Courses";
import FAQ from "./Components/FAQ/FAQ";
import Shaping from "./Components/Footer/Shaping";
import Help from "./Components/Help/Help";
import LiveOnlineClasses from "./Components/live-online-classs/LiveOnlineClasses";
import Programs from "./Components/Programs/Programs";
import Subscribe from "./Components/Subscripe/Subscripe";
import RecordedClasses from "./Components/RecordedClasses/RecordedClasses";
import Testimonials from "./Components/Testimonials/Testimonials";
import Hero from "./Components/Hero/Hero";

function App() {
  return (
    <>
      <Hero />
      <Courses />
      <CourseSuggestion />
      <Programs />
      <RecordedClasses />
      <LiveOnlineClasses />
      <Help />
      <Testimonials />
      <FAQ />
      <Subscribe />
      <Shaping />
    </>
  );
}

export default App;
