document.getElementById("registerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    let username = document.getElementById("regUsername").value;
    let password = document.getElementById("regPassword").value;
    let firstName = document.getElementById("firstName").value;
    let lastName = document.getElementById("lastName").value;
    let newUser = {
        uname: username,
        psw: password,
        firstName: firstName,
        lastName: lastName,
        best:0
    }
    let users = localStorage.getItem("users");
    users = users == undefined ? {} : JSON.parse(users);
    if (Object.keys(users).includes(username) == false) {
        users[username] = newUser;
        localStorage.setItem("users", JSON.stringify(users));
        localStorage.setItem("currentUser", JSON.stringify(newUser));
        alert("נרשמת בהצלחה!");
        window.location.href = window.location.origin +"/homePage/homePage.html";  
    }
    else
     {
        alert("שם המשתמש כבר קיים!");
    } 
});

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;
    let users = localStorage.getItem("users");
    users = users == undefined ? {} : JSON.parse(users);

    if (Object.keys(users).includes(username) == true) 
    {
        if (users[username].psw == password)
        {
            let currentUser = users[username];
            localStorage.setItem("currentUser", JSON.stringify(currentUser));
            window.location.href = window.location.origin +"/homePage/homePage.html";
        }
        else
        {
            alert("שם משתמש או סיסמה שגויים!");
        }
    }
});


document.getElementById("regist").addEventListener("click", function() {
    document.getElementById("registerForm").style.display="block";
    document.getElementById("loginForm").style.display="none";
});


document.getElementById("login").addEventListener("click", function() {
    document.getElementById("loginForm").style.display="block";
    document.getElementById("registerForm").style.display="none";
});