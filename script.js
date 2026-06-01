var backendUrl = "http://localhost:3000";

var currentUser = null;
var completedLessons = 0;
var currentCourseTitle = "No course opened yet.";
var currentCourseId = null;
var currentCourseIndex = -1;
var currentCourses = [];
var activeQuizQuestions = [];

var quizBank = {
  web: [
    ["What does HTML mainly define in a web page?", ["Page structure", "Database records", "Network routing", "Server memory"], 0],
    ["Which language is used for styling web pages?", ["MySQL", "CSS", "C", "Python only"], 1],
    ["Which JavaScript method can select an element by id?", ["getElementById", "selectTable", "fetchId", "queryDatabase"], 0],
    ["What does responsive design mean?", ["Design adjusts to different screens", "Only desktop design", "No images allowed", "Database backup"], 0],
    ["Which tag is used to connect CSS to HTML?", ["script", "style-link", "link", "css"], 2],
    ["What is JavaScript used for in the browser?", ["Adding interactivity", "Creating MySQL tables", "Formatting disks", "Replacing the internet"], 0],
    ["Which protocol loads secure web pages?", ["FTP", "HTTPS", "SMTP", "POP3"], 1],
    ["What does API mean?", ["Application Programming Interface", "Applied Program Internet", "Advanced Page Icon", "Automatic Program Install"], 0]
  ],
  database: [
    ["What is a database?", ["Organized collection of data", "A video player", "A CSS file", "A browser tab"], 0],
    ["Which language is used to query relational databases?", ["HTML", "SQL", "CSS", "HTTP"], 1],
    ["What is a primary key?", ["Unique identifier for a record", "A password", "A video title", "A CSS property"], 0],
    ["What does normalization help reduce?", ["Data duplication", "Screen brightness", "Video size only", "Keyboard input"], 0],
    ["Which SQL command adds new data?", ["INSERT", "SHOW", "STYLE", "WATCH"], 0],
    ["Which SQL command retrieves data?", ["SELECT", "PUSH", "OPEN", "LINK"], 0],
    ["What is a foreign key used for?", ["Linking related tables", "Changing colors", "Playing audio", "Starting Apache"], 0],
    ["Which tool are we using to view MySQL tables?", ["phpMyAdmin", "Paint", "Notepad", "Calculator"], 0]
  ],
  algorithm: [
    ["What is an algorithm?", ["Step-by-step solution", "A monitor", "A database column", "A video format"], 0],
    ["Which data structure works by LIFO?", ["Queue", "Stack", "Tree", "Graph"], 1],
    ["Which data structure works by FIFO?", ["Queue", "Stack", "Array only", "HTML"], 0],
    ["What is an array?", ["Collection of elements", "A network cable", "A CSS selector", "A login role"], 0],
    ["Which data structure has nodes and edges?", ["Graph", "String", "Button", "Form"], 0],
    ["Binary search requires data to be what?", ["Sorted", "Encrypted", "Deleted", "Uploaded"], 0],
    ["What does Big O describe?", ["Algorithm efficiency", "Screen size", "Font weight", "Database name"], 0],
    ["Which structure is hierarchical?", ["Tree", "Queue only", "Array only", "Button"], 0]
  ],
  network: [
    ["What is a computer network?", ["Connected devices sharing resources", "A CSS file", "A local variable", "A video title"], 0],
    ["What does IP stand for?", ["Internet Protocol", "Internal Program", "Image Processor", "Input Password"], 0],
    ["Which device forwards packets between networks?", ["Router", "Keyboard", "Monitor", "Speaker"], 0],
    ["What does DNS translate?", ["Domain names to IP addresses", "CSS to HTML", "Video to audio", "Password to role"], 0],
    ["Which protocol is used for web browsing?", ["HTTP/HTTPS", "SQL", "CSS", "USB"], 0],
    ["LAN means what?", ["Local Area Network", "Large App Node", "Login Access Name", "Link Admin Network"], 0],
    ["What is bandwidth?", ["Data transfer capacity", "A database row", "A password rule", "A course title"], 0],
    ["What is packet switching?", ["Sending data in small units", "Styling buttons", "Deleting rows", "Typing password"], 0]
  ],
  software: [
    ["What does SDLC mean?", ["Software Development Life Cycle", "System Data Link Code", "Simple Design Line Color", "Server Database Login Control"], 0],
    ["Which phase gathers user needs?", ["Requirements analysis", "Deployment only", "Color selection", "Video playback"], 0],
    ["What is software testing for?", ["Finding defects", "Changing monitor size", "Writing only CSS", "Deleting users"], 0],
    ["What is maintenance?", ["Improving software after delivery", "Only login", "Only printing", "Only uploading videos"], 0],
    ["Which document describes system features?", ["Requirements specification", "Music file", "Image file", "Router table"], 0],
    ["What is a use case?", ["User-system interaction", "CSS color", "Database password", "Browser cache"], 0],
    ["What does version control manage?", ["Code changes", "Only videos", "Only quizzes", "Only icons"], 0],
    ["What is debugging?", ["Finding and fixing errors", "Adding students only", "Changing wallpaper", "Watching videos"], 0]
  ],
  operating: [
    ["What is an operating system?", ["Software that manages hardware and applications", "A CSS theme", "A course card", "A video link"], 0],
    ["What is a process?", ["Program in execution", "A database column", "A button style", "A network cable"], 0],
    ["What does scheduling decide?", ["Which process runs next", "Which color is used", "Which password is hidden", "Which image downloads"], 0],
    ["What is memory management?", ["Allocating and tracking memory", "Styling inputs", "Adding quizzes only", "Writing HTML headings"], 0],
    ["What is a file system?", ["Method for storing and organizing files", "A JavaScript alert", "A CSS class", "A router"], 0],
    ["Which is an example of OS?", ["Windows", "HTML", "MySQL query", "YouTube link"], 0],
    ["What is multitasking?", ["Running multiple tasks", "Only one button", "Deleting rows", "Styling tables"], 0],
    ["What is a kernel?", ["Core part of OS", "A database table only", "A quiz option", "A webpage image"], 0]
  ],
  ai: [
    ["What is artificial intelligence?", ["Systems performing tasks that require intelligence", "A CSS file", "A router", "A password"], 0],
    ["What is machine learning?", ["Learning patterns from data", "Writing HTML only", "Changing fonts", "Opening XAMPP"], 0],
    ["What is training data?", ["Data used to teach a model", "Only video files", "Only CSS colors", "Only usernames"], 0],
    ["What is classification?", ["Assigning categories", "Drawing borders", "Deleting records", "Uploading videos"], 0],
    ["What is natural language processing?", ["Computers working with human language", "Only CSS styling", "Only SQL insert", "Only video play"], 0],
    ["What is overfitting?", ["Model memorizes training data too much", "Button too large", "Database missing", "Video too short"], 0],
    ["What is prediction?", ["Estimating an outcome", "Changing password", "Styling text", "Opening folder"], 0],
    ["What is computer vision?", ["AI working with images/video", "A browser tab", "A SQL role", "A CSS grid"], 0]
  ]
};

function switchLoginTab(type) {
  document.getElementById("studentLoginPanel").classList.toggle("active", type === "student");
  document.getElementById("adminLoginPanel").classList.toggle("active", type === "admin");
  document.getElementById("registerPanel").classList.remove("active");
  document.getElementById("studentTab").classList.toggle("active", type === "student");
  document.getElementById("adminTab").classList.toggle("active", type === "admin");
}

function showRegisterPanel() {
  document.getElementById("studentLoginPanel").classList.remove("active");
  document.getElementById("adminLoginPanel").classList.remove("active");
  document.getElementById("registerPanel").classList.add("active");
  document.getElementById("studentTab").classList.remove("active");
  document.getElementById("adminTab").classList.remove("active");
}

function enterApp(startPage) {
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("locked");
  showSection(startPage);
}
function showSection(sectionId) {
  var publicPages = ["login", "register"];
  var studentPages = ["dashboard", "courses", "lesson", "quiz"];

  if (!currentUser && publicPages.indexOf(sectionId) === -1) {
    alert("Please login before accessing the learning platform.");
    sectionId = "login";
  }

  if (sectionId === "admin") {
    if (!currentUser) {
      alert("Please login as admin first.");
      sectionId = "login";
    } else if (currentUser.role !== "admin") {
      alert("Only admin or lecturer can access this page.");
      sectionId = "dashboard";
    }
  }

  if (sectionId === "quiz") {
    renderQuiz();
  }

  var pages = document.querySelectorAll(".page");
  var navButtons = document.querySelectorAll("[data-nav]");

  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove("active");
  }

  for (var j = 0; j < navButtons.length; j++) {
    navButtons[j].classList.toggle("active", navButtons[j].dataset.nav === sectionId);
  }

  document.getElementById(sectionId).classList.add("active");

  if (sectionId === "courses" || sectionId === "lesson") {
    loadCourses();
  }
}

function updateDashboard() {
  var welcomeText = document.getElementById("welcomeText");
  var progressText = document.getElementById("progressText");
  var progressNumber = document.getElementById("progressNumber");
  var currentCourseText = document.getElementById("currentCourseText");
  var userChip = document.getElementById("userChip");

  if (currentUser) {
    welcomeText.textContent = "Welcome, " + currentUser.name + " (" + currentUser.role + "). Continue your learning.";
    userChip.textContent = currentUser.name + " - " + currentUser.role;
  } else {
    welcomeText.textContent = "Welcome. Continue your learning here.";
    userChip.textContent = "Guest";
  }

  progressNumber.textContent = completedLessons;
  progressText.textContent = "You have completed " + completedLessons + " lesson(s).";
  currentCourseText.textContent = currentCourseTitle;
}

function registerUser() {
  var name = document.getElementById("registerName").value;
  var email = document.getElementById("registerEmail").value;
  var password = document.getElementById("registerPassword").value;

  if (name === "" || email === "" || password === "") {
    alert("Please fill all registration details.");
    return;
  }

  fetch(backendUrl + "/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name, email: email, password: password })
  })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      alert(data.message);
      if (data.success) {
        document.getElementById("registerName").value = "";
        document.getElementById("registerEmail").value = "";
        document.getElementById("registerPassword").value = "";
        switchLoginTab("student");
      }
    })
    .catch(function(error) {
      alert("Could not connect to backend. Make sure node server.js is running.");
      console.log(error);
    });
}

function loginUser(type) {
  var email = type === "admin" ? document.getElementById("adminEmail").value : document.getElementById("loginEmail").value;
  var password = type === "admin" ? document.getElementById("adminPassword").value : document.getElementById("loginPassword").value;

  if (email === "" || password === "") {
    alert("Please enter email and password.");
    return;
  }

  fetch(backendUrl + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email, password: password })
  })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      if (!data.success) {
        alert(data.message);
        return;
      }

      if (type === "admin" && data.user.role !== "admin") {
        alert("This account is not an admin account.");
        return;
      }

      if (type === "student" && data.user.role === "admin") {
        alert("Please use the Admin Login panel for this account.");
        return;
      }

      currentUser = data.user;
      updateDashboard();
      alert(data.message);
      enterApp(type === "admin" ? "admin" : "dashboard");
    })
    .catch(function(error) {
      alert("Could not connect to backend. Make sure node server.js is running.");
      console.log(error);
    });
}

function logoutUser() {
  currentUser = null;
  currentCourseId = null;
  currentCourseIndex = -1;
  currentCourseTitle = "No course opened yet.";
  completedLessons = 0;

  document.getElementById("loginEmail").value = "";
  document.getElementById("loginPassword").value = "";
  document.getElementById("adminEmail").value = "";
  document.getElementById("adminPassword").value = "";

  updateDashboard();
  document.getElementById("appShell").classList.add("locked");
  document.getElementById("authScreen").classList.remove("hidden");
  switchLoginTab("student");
  alert("You have logged out successfully.");
}

function convertToEmbedLink(videoLink) {
  if (videoLink.includes("youtube.com/watch?v=")) {
    return videoLink.replace("watch?v=", "embed/");
  }

  if (videoLink.includes("youtu.be/")) {
    return videoLink.replace("youtu.be/", "www.youtube.com/embed/");
  }

  return videoLink;
}

function loadCourses() {
  fetch(backendUrl + "/courses")
    .then(function(response) { return response.json(); })
    .then(function(courses) {
      currentCourses = Array.isArray(courses) ? courses : [];
      renderCourses(currentCourses);
      renderPlaylist();
    })
    .catch(function(error) {
      alert("Could not load courses from database.");
      console.log(error);
    });
}

function filterCourses() {
  var keyword = document.getElementById("courseSearch").value.toLowerCase();

  var filtered = currentCourses.filter(function(course) {
    return course.title.toLowerCase().includes(keyword) || course.description.toLowerCase().includes(keyword);
  });

  renderCourses(filtered);
}

function renderCourses(courses) {
  var courseList = document.getElementById("courseList");
  courseList.innerHTML = "";

  if (courses.length === 0) {
    courseList.innerHTML = "<p>No courses found. Login as admin and add a learning course.</p>";
    return;
  }

  for (var i = 0; i < courses.length; i++) {
    var originalIndex = currentCourses.findIndex(function(item) {
      return item.id === courses[i].id;
    });

    var course = document.createElement("article");
    course.className = "course-card";

    var code = document.createElement("span");
    code.className = "course-code";
    code.textContent = "CS Course";

    var title = document.createElement("h3");
    title.textContent = courses[i].title;

    var description = document.createElement("p");
    description.textContent = courses[i].description;

    var button = document.createElement("button");
    button.className = "primary";
    button.textContent = "Open Course";
    button.onclick = (function(index) {
      return function() {
        openCourse(index);
      };
    })(originalIndex);

    course.appendChild(code);
    course.appendChild(title);
    course.appendChild(description);
    course.appendChild(button);
    courseList.appendChild(course);
  }
}

function renderPlaylist() {
  var playlistList = document.getElementById("playlistList");
  var playlistCount = document.getElementById("playlistCount");

  playlistList.innerHTML = "";
  playlistCount.textContent = currentCourses.length + " lesson(s)";

  for (var i = 0; i < currentCourses.length; i++) {
    var button = document.createElement("button");
    button.className = "playlist-item";
    button.textContent = i + 1 + ". " + currentCourses[i].title;

    if (i === currentCourseIndex) {
      button.classList.add("active");
    }

    button.onclick = (function(index) {
      return function() {
        openCourse(index);
      };
    })(i);

    playlistList.appendChild(button);
  }
}

function getQuizType(title) {
  var lower = title.toLowerCase();

  if (lower.includes("database") || lower.includes("sql")) return "database";
  if (lower.includes("data structure") || lower.includes("algorithm")) return "algorithm";
  if (lower.includes("network")) return "network";
  if (lower.includes("software")) return "software";
  if (lower.includes("operating")) return "operating";
  if (lower.includes("artificial") || lower.includes("intelligence") || lower.includes("ai")) return "ai";

  return "web";
}

function openCourse(index) {
  if (index < 0 || index >= currentCourses.length) {
    alert("Course not found.");
    return;
  }

  var course = currentCourses[index];

  document.getElementById("lessonTitle").textContent = course.title;
  document.getElementById("lessonDescription").textContent = course.description;
  document.getElementById("lessonVideo").src = convertToEmbedLink(course.video_link);

  currentCourseId = course.id;
  currentCourseIndex = index;
  currentCourseTitle = course.title;
  activeQuizQuestions = quizBank[getQuizType(course.title)];

  updateDashboard();
  renderPlaylist();
  renderQuiz();
  showSection("lesson");
}

function previousCourse() {
  if (currentCourseIndex <= 0) {
    alert("This is the first lesson.");
    return;
  }

  openCourse(currentCourseIndex - 1);
}

function nextCourse() {
  if (currentCourseIndex >= currentCourses.length - 1) {
    alert("This is the last lesson.");
    return;
  }

  openCourse(currentCourseIndex + 1);
}

function renderQuiz() {
  var container = document.getElementById("quizContainer");
  var title = document.getElementById("quizTitle");
  var intro = document.getElementById("quizIntro");

  container.innerHTML = "";

  if (!currentCourseId) {
    title.textContent = "Course Quiz";
    intro.textContent = "Open a course first to load its unique assessment questions.";
    container.innerHTML = "<div class='quiz-card'><h3>No course selected</h3><p>Please go to Courses, open a lesson, then take the quiz.</p></div>";
    return;
  }

  title.textContent = currentCourseTitle + " Quiz";
  intro.textContent = "This assessment contains " + activeQuizQuestions.length + " questions based on the selected course.";

  for (var i = 0; i < activeQuizQuestions.length; i++) {
    var question = activeQuizQuestions[i];
    var card = document.createElement("div");
    card.className = "quiz-card";

    var html = "<h3>Question " + (i + 1) + "</h3><p>" + question[0] + "</p>";

    for (var j = 0; j < question[1].length; j++) {
      html += "<label class='option'><input type='radio' name='q" + i + "' value='" + j + "'> " + question[1][j] + "</label>";
    }

    card.innerHTML = html;
    container.appendChild(card);
  }
}

function resetQuizAnswers() {
  var answers = document.querySelectorAll("#quizContainer input[type='radio']");

  for (var i = 0; i < answers.length; i++) {
    answers[i].checked = false;
  }
}

function markComplete() {
  if (!currentUser) {
    alert("Please login first.");
    switchLoginTab("student");
    return;
  }

  if (!currentCourseId) {
    alert("Please open a course first.");
    showSection("courses");
    return;
  }

  completedLessons = completedLessons + 1;

  fetch(backendUrl + "/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: currentUser.id,
      course_id: currentCourseId,
      completed_lessons: completedLessons
    })
  })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      alert(data.message);
      updateDashboard();
      showSection("dashboard");
    })
    .catch(function(error) {
      alert("Could not save progress.");
      console.log(error);
    });
}

function checkQuiz() {
  if (!currentUser || !currentCourseId) {
    alert("Please login and open a course before submitting quiz.");
    return;
  }

  var score = 0;

  for (var i = 0; i < activeQuizQuestions.length; i++) {
    var answer = document.querySelector("input[name='q" + i + "']:checked");

    if (!answer) {
      alert("Please answer all quiz questions.");
      return;
    }

    if (Number(answer.value) === activeQuizQuestions[i][2]) {
      score = score + 1;
    }
  }

  document.getElementById("scoreText").textContent = score + " / " + activeQuizQuestions.length;

  fetch(backendUrl + "/quiz-results", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: currentUser.id,
      course_id: currentCourseId,
      score: score,
      total_questions: activeQuizQuestions.length
    })
  })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      alert("You scored " + score + " out of " + activeQuizQuestions.length + ". " + data.message);
      showSection("dashboard");
    })
    .catch(function(error) {
      alert("Quiz score shown, but could not save to database.");
      console.log(error);
    });
}

function saveCourse() {
  if (!currentUser || currentUser.role !== "admin") {
    alert("Only admin or lecturer can add courses.");
    showSection("dashboard");
    return;
  }

  var title = document.getElementById("courseTitle").value;
  var video = document.getElementById("videoLink").value;
  var description = document.getElementById("courseDescription").value;

  if (title === "" || video === "" || description === "") {
    alert("Please fill all course details.");
    return;
  }

  fetch(backendUrl + "/courses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: title,
      video_link: convertToEmbedLink(video),
      description: description
    })
  })
    .then(function(response) { return response.json(); })
    .then(function(data) {
      alert(data.message);

      if (data.success) {
        document.getElementById("courseTitle").value = "";
        document.getElementById("videoLink").value = "";
        document.getElementById("courseDescription").value = "";
        loadCourses();
        showSection("courses");
      }
    })
    .catch(function(error) {
      alert("Could not save course. Make sure backend and MySQL are running.");
      console.log(error);
    });
}

function clearCourses() {
  alert("Courses are stored in MySQL. Delete them from phpMyAdmin if needed.");
}

updateDashboard();
loadCourses();




