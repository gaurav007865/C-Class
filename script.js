const API = "https://script.google.com/macros/s/AKfycbyxTrI-JiXcYgWAiBMeCUMrGfEwayC_89zBM9eqpkEwUbfpebTYHw2pgRXJMOwdqW1t/exec";

// LOGIN
function login() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  fetch(API, {
    method: "POST",
    body: new URLSearchParams({ action: "login", email, password: pass })
  })
  .then(r => r.text())
  .then(res => {
    if (res === "SUCCESS") {
      localStorage.setItem("email", email);
      window.location = "home.html";
    } else {
      alert("Wrong login");
    }
  });
}

// REGISTER
function register() {
  fetch(API, {
    method: "POST",
    body: new URLSearchParams({
      action: "register",
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
      profile_pic: document.getElementById("profile_pic").value,
      bio: ""
    })
  })
  .then(r => r.text())
  .then(res => {
    if (res === "REGISTERED") {
      alert("Account Created!");
      window.location = "index.html";
    }
  });
}

// CREATE POST
function createPost() {
  let email = localStorage.getItem("email");

  fetch(API, {
    method: "POST",
    body: new URLSearchParams({
      action: "createPost",
      email,
      content: document.getElementById("caption").value,
      image_url: document.getElementById("image_url").value
    })
  })
  .then(r => r.text())
  .then(res => {
    if (res === "POST_ADDED") {
      alert("Post Created!");
      window.location = "home.html";
    }
  });
}
