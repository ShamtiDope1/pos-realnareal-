const user = document.getElementById("user");
const pass = document.getElementById("pw")
const login = document.getElementById("login1");



login.addEventListener("click",  (e) =>{


    e.preventDefault()
if (user.value === "admin" && pass.value === "admin"){

    window.location.href = "adminpage.html";
}

else{
    alert("Wrong username and Password")
}
   
} )

