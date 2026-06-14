let signupForm = document.getElementById("signupForm");
let loginForm = document.getElementById("loginForm");

function showToast(msg, type){
    let toast = document.getElementById("toast");
    toast.innerText = msg;
    toast.style.display = "block";
    toast.style.background = type === "success" ? "green" : "red";

    setTimeout(()=>{
        toast.style.display = "none";
    },3000);
}

// TAB SWITCH
function showForm(type){
    if(type === "signup"){
        signupForm.classList.add("activeForm");
        loginForm.classList.remove("activeForm");
        document.getElementById("signupTab").classList.add("active");
        document.getElementById("loginTab").classList.remove("active");
    }else{
        loginForm.classList.add("activeForm");
        signupForm.classList.remove("activeForm");
        document.getElementById("loginTab").classList.add("active");
        document.getElementById("signupTab").classList.remove("active");
    }
}

// SIGNUP
signupForm.addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let address = document.getElementById("address").value;
    let contact = document.getElementById("contact").value;

    if(!name || !email || !password || !confirmPassword || !address || !contact){
        showToast("Fill all fields", "error");
        return;
    }

    if(password !== confirmPassword){
        showToast("Password not match", "error");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exist = users.find(u => u.email === email);
    if(exist){
        showToast("Email already exists", "error");
        return;
    }

    users.push({name,email,password,address,contact});
    localStorage.setItem("users", JSON.stringify(users));

    showToast("Account Created Successfully", "success");
    signupForm.reset();
});

// LOGIN
loginForm.addEventListener("submit", function(e){
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.email === email && u.password === password);

    if(!user){
        showToast("Invalid login details", "error");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    showToast("Login Successful", "success");

    setTimeout(()=>{
        alert("Welcome " + user.name);
    },1000);
});