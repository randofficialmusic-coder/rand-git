// JavaScript Feature 1: Show scroll to top button when user scrolls down
window.onscroll = function() {
  var btn = document.getElementById("scrollBtn");
  // if user scrolled more than 200px show the button
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

// Function to scroll back to the top of the page
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// JavaScript Feature 2: Form validation
function checkForm() {
  // get the values from the form fields
  var name = document.getElementById("nameInput").value;
  var email = document.getElementById("emailInput").value;
  var message = document.getElementById("messageInput").value;
  var msgBox = document.getElementById("formMessage");

  // check if name is empty
  if (name == "") {
    msgBox.style.color = "red";
    msgBox.textContent = "Please enter your name!";
    return;
  }

  // check if email is empty
  if (email == "") {
    msgBox.style.color = "red";
    msgBox.textContent = "Please enter your email!";
    return;
  }

  // check if message is empty
  if (message == "") {
    msgBox.style.color = "red";
    msgBox.textContent = "Please write a message!";
    return;
  }

  // if everything is ok show success message
  msgBox.style.color = "green";
  msgBox.textContent = "Thank you " + name + "! Your message was sent!";

  // clear the form fields after sending
  document.getElementById("nameInput").value = "";
  document.getElementById("emailInput").value = "";
  document.getElementById("messageInput").value = "";
}