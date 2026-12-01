import { useState } from "react";
import { COURSES } from "./courses";
import CourseList from "./CourseList";
import ScheduleSummary from "./ScheduleSummary";

function App() {
  const [selectedCourses, setSelectedCourses] = useState([]);

  function handleAddCourse(course) {
    const alreadyAdded = selectedCourses.some((item) => item.id === course.id);

    if (alreadyAdded) return;

    setSelectedCourses([...selectedCourses, course]);
  }

  function handleRemoveCourse(courseId) {
    setSelectedCourses((prevCourses) =>
      prevCourses.filter((course) => course.id !== courseId),
    );
  }
  // main for the app component
  return (
    <main>
      <h1>OU CSE Semester Course Planner</h1>

      <p>Selected Courses: {selectedCourses.length}</p>

      <CourseList courses={COURSES} onAddCourse={handleAddCourse} />

      <hr />

      <ScheduleSummary
        selectedCourses={selectedCourses}
        onRemoveCourse={handleRemoveCourse}
      />
    </main>
  );
}

export default App;
