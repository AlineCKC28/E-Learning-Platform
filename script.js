let courses = [
  {id:1, title:"HTML Course", lessons:["Introduction to HTML","Basic Tags","Forms"], completed:false, lessonStatus:[false,false,false]},
  {id:2, title:"CSS Course", lessons:["Selectors","Box Model","Flexbox and Grid"], completed:false, lessonStatus:[false,false,false]},
  {id:3, title:"JavaScript Course", lessons:["Variables and Types","Functions and Objects","DOM and Events"], completed:false, lessonStatus:[false,false,false]}
];


// Load progress from localStorage
const savedCourses = JSON.parse(localStorage.getItem('courses'));
if(savedCourses) courses = savedCourses;

const courseListEl = document.getElementById('course-list');
const courseDetailEl = document.getElementById('course-detail');

function saveProgress() {
  localStorage.setItem('courses', JSON.stringify(courses));
}

function renderCourseList(){
  courseListEl.innerHTML = "";
  courses.forEach(course => {
    const div = document.createElement('div');
    div.className = "course-item";
    div.innerHTML = `
      <span>${course.title}</span>
      <button onclick="toggleCourseDetail(${course.id})">View Course</button>
    `;
    courseListEl.appendChild(div);
  });
}

function toggleCourseDetail(courseId){
  const course = courses.find(c=>c.id===courseId);
  courseDetailEl.innerHTML = `
    <h2>${course.title}</h2>
    <div>${course.lessons.map((lesson,i)=>`
      <div class="lesson ${course.lessonStatus[i]?'completed':''}" onclick="toggleLesson(${course.id},${i})" id="lesson-${i}">
        ${lesson}
      </div>
    `).join('')}</div>
    <button onclick="toggleCourseCompletion(${course.id})">
      ${course.completed?"Mark as Incomplete":"Mark as Completed"}
    </button>
    <button onclick="closeDetail()" style="margin-left:12px; background:#ccc; color:#000">
      Back
    </button>
  `;
  courseDetailEl.classList.remove('hidden');
  courseListEl.classList.add('hidden');
}

function toggleLesson(courseId, lessonIndex){
  const course = courses.find(c=>c.id===courseId);
  course.lessonStatus[lessonIndex] = !course.lessonStatus[lessonIndex];
  course.completed = course.lessonStatus.every(s => s);
  saveProgress();
  toggleCourseDetail(courseId);
}

function toggleCourseCompletion(courseId){
  const course = courses.find(c=>c.id===courseId);
  course.completed = !course.completed;
  course.lessonStatus = course.lessonStatus.map(()=>course.completed);
  saveProgress();
  toggleCourseDetail(courseId);
}

function closeDetail(){
  courseDetailEl.classList.add('hidden');
  courseListEl.classList.remove('hidden');
  renderCourseList();
}

renderCourseList();
