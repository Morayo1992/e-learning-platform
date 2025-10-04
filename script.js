// Course data
const courses = [
  {
    id: 1,
    title: "HTML Basics",
    description: "Learn the structure of web pages using HTML.",
    lessons: ["Introduction to HTML", "Tags and Elements", "Building Your First Page"]
  },
  {
    id: 2,
    title: "CSS Fundamentals",
    description: "Style your websites and make them beautiful with CSS.",
    lessons: ["Selectors and Properties", "Box Model", "Flexbox & Grid"]
  },
  {
    id: 3,
    title: "JavaScript Essentials",
    description: "Make your website interactive with JavaScript.",
    lessons: ["Variables & Data Types", "Functions", "DOM Manipulation"]
  }
];

// Display course list on index.html
if (document.getElementById("course-list")) {
  const courseList = document.getElementById("course-list");
  courseList.innerHTML = courses
    .map(course => `
      <div class="course-card">
        <h2>${course.title}</h2>
        <p>${course.description}</p>
        <a href="course.html?id=${course.id}" class="btn">View Details</a>
      </div>
    `)
    .join("");
}

// Display course details on course.html
if (document.getElementById("course-details")) {
  const params = new URLSearchParams(window.location.search);
  const courseId = parseInt(params.get("id"));
  const course = courses.find(c => c.id === courseId);

  if (course) {
    document.getElementById("course-title").textContent = course.title;
    document.getElementById("course-details").innerHTML = `
      <h3>Lessons:</h3>
      <ul>${course.lessons.map(lesson => `<li>${lesson}</li>`).join("")}</ul>
    `;

    const completeBtn = document.getElementById("complete-btn");
    const completedCourses = JSON.parse(localStorage.getItem("completedCourses")) || [];

    if (completedCourses.includes(courseId)) {
      completeBtn.textContent = "Completed ✔";
      completeBtn.classList.add("completed");
    }

    completeBtn.addEventListener("click", () => {
      let updated = JSON.parse(localStorage.getItem("completedCourses")) || [];
      if (!updated.includes(courseId)) {
        updated.push(courseId);
        localStorage.setItem("completedCourses", JSON.stringify(updated));
        completeBtn.textContent = "Completed ✔";
        completeBtn.classList.add("completed");
      }
    });
  }
}
