let username = document.querySelector("#email");
let password = document.querySelector("#password");
let loginBtn = document.querySelector("#sign_in");

let getUsername = localStorage.getItem("email")

let getpassword = localStorage.getItem("password")


loginBtn.addEventListener("click" , function (e){
    e.preventDefault()
    if(username.value === "" || password.value === ""){
        alert("please fill data")
    }else {
        if(getUsername && getUsername.trim() === email.value.trim() && getpassword && getpassword=== password.value){
            setTimeout(() => {
                window.location = "index.html"
            }, 1500);
        }else {
            alert("wrong email or password")
        }
    }
})



