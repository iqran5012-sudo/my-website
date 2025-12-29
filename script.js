function welcomeMsg(){
  alert("Welcome to the Student Guidance Portal!");
}

function submitMsg(){
  alert("Your message has been sent!");
}

// SIGNUP
function signup(){
  let name = signupName.value;
  let email = signupEmail.value;
  let password = signupPassword.value;

  if(!name || !email || !password){
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("user", JSON.stringify({name,email,password}));
  alert("Account created successfully!");
  window.location.href = "login.html";
}

// LOGIN
function login(){
  let email = loginEmail.value;
  let password = loginPassword.value;

  let user = JSON.parse(localStorage.getItem("user"));

  if(!user){
    alert("No account found");
    return;
  }

  if(email === user.email && password === user.password){
    localStorage.setItem("loggedIn","true");
    localStorage.setItem("username",user.name);
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Incorrect details");
  }
}

// LOGOUT
function logout(){
  localStorage.clear();
  alert("Logged out successfully");
  window.location.href = "index.html";
}

// CHECK LOGIN FOR COURSES PAGE
function checkLogin(){
  let logged = localStorage.getItem("loggedIn");
  if(logged !== "true"){
    alert("Please login to view courses");
    window.location.href = "login.html";
  }
}

// NAVBAR
window.onload = function(){
  let menu = document.getElementById("menu");
  let logged = localStorage.getItem("loggedIn");
  let name = localStorage.getItem("username");

  if(!menu) return;

  if(logged === "true"){
    menu.innerHTML = `
      <a href="index.html">Home</a>
      <a href="courses.html">Courses</a>  <!-- Correct courses page link -->
      <a href="guidance.html">Guidance</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
      <span style="color:white;">Welcome, ${name}</span>
      <a href="#" onclick="logout()">Logout</a>
    `;
  } else {
    menu.innerHTML = `
      <a href="index.html">Home</a>
      <a href="login.html">Courses</a>  <!-- Redirect to login if not logged in -->
      <a href="guidance.html">Guidance</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
      <a href="login.html">Login</a>
    `;
  }
}