let username = document.querySelector("#username");
let username2 = document.querySelector("#username2");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let registerBtn = document.querySelector("#sign_up");


registerBtn.addEventListener("click", function (e) {
e.preventDefault()
    if (username.value === "" || username2.value === "" || email.value === "" || password.value === "") {
    alert("please fill data");
  } else {
    localStorage.setItem("username", username.value);
    localStorage.setItem("username2", username2.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("password", password.value);
    setTimeout(() =>{
        window.location ="login.html"
    }, 1500)
  }

});
