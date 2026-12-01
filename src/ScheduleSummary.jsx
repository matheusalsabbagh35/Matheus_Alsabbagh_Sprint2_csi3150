function ScheduleSummary({ selectedCourses, onRemoveCourse }) {
  const totalCredits = selectedCourses.reduce(
    (sum, course) => sum + course.credits,
    0,
  );
  // Calculate the total credits for the selected courses
  return (
    <section>
      <h2>My Schedule</h2>

      {selectedCourses.length === 0 ? (
        <p>No courses selected yet.</p>
      ) : (
        <>
          <ul>
            {selectedCourses.map((course) => (
              <li key={course.id}>
                <span>
                  {course.code} - {course.title} ({course.credits} cr)
                </span>

                <button onClick={() => onRemoveCourse(course.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <p>Total Credits: {totalCredits}</p>
          {/* cant exceed 16 credits */}
          {totalCredits > 16 && (
            <p>Warning: Credit overload (exceeds 16 credits).</p>
          )}
        </>
      )}
    </section>
  );
}
export default ScheduleSummary;
