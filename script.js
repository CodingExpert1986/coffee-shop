function registerUser(userData) {
  console.log("Registering user with data:", userData);

  alert(`Account created successfully for ${userData.name}!`);

  window.location.href = "login.html";
}

function loginUser(loginData) {
  console.log("Logging in user with data:", loginData);

  alert("Login attempted successfully!");

  //Redirect to dashboard or home page after login
  //window.location.href = "dashboard.html";
}
