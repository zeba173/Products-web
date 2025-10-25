const username = /^[A-Za-z]{3,}$/;
const password = /^[A-Za-z0-9]{4,}[@$./]{1}$/;
const email = /^[A-Za-z0-9.$&_]{3,}@[A-Za-z]+\.[A-Za-z]{2,}$/;


function registerValidate()
{
    const nm = document.getElementById("registerUser").value.trim();
    const pass = document.getElementById("registerPass").value.trim();
    const cpass = document.getElementById("registerCPass").value.trim();
    const em = document.getElementById("email").value;


    if(nm === "" && pass === "" && cpass === "" && em === "")
    {
        alert("All fields are required!")
        return false;
    }
    else if(nm === "")
    {
        alert("User Name cannot be empty!");
        return false;
    }
    else if(!username.test(nm))
    {
        alert("User Name must be only alphabets! (min 3)");
        return false;
    }
    else if(em === "")
    {
        alert("Email cannot be empty!");
        return false;
    }
    else if(!email.test(em))
    {
        alert("Please enter valid email!");
        return false;
    }
    else if(pass === "")
    {
        alert("Password cannot be empty!");
        return false;
    }           
    else if(!password.test(pass))
    {            
        alert("Password must be atleast 5 characters with one special char.");            
        return false;
    } 
    else if(cpass === "")
    {
        alert("Confirm Password cannot be empty.");
        return false;
    }           
    else if(cpass !== pass)
    {
        alert("Passwords do not match");
        return false;
    }
    else             
    {
        return true;           
    }
}


function loginValidate()
{        
    const nm = document.getElementById("loginUser").value.trim();
    const pass = document.getElementById("loginPass").value.trim();
            
    if(nm === "" && pass === "")
    {
        alert("All fields are required!")
        return false;
    }
    else if(nm === "")
    {
        alert("User Name cannot be empty!");
        return false;
    }
    else if(!username.test(nm))
    {
        alert("User Name must be only alphabets! (min 3)");
        return false;
    }
    else if(pass === "")
    {   
        alert("Password cannot be empty!");
        return false;
    }           
    else if(!password.test(pass))
    {            
        alert("Password must be atleast 5 characters with one special char.");            
        return false;
    }           
    else             
    {
        return true;           
    }
            
}