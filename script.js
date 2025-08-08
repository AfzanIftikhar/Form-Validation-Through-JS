let form = document.querySelector("form")
let user = document.querySelector("#user")
let ptr = document.querySelector("#ptr")
let userInput = document.querySelector("#username")

let email = document.querySelector("#email")
let password = document.querySelector("#password")
let confirmPassword = document.querySelector("#confirmPassword")

form.addEventListener("submit" , function(e){

    e.preventDefault()

    document.querySelector(".userError") .textContent = " "
    document.querySelector(".emailError") .textContent = " "
    document.querySelector(".passError") .textContent = " "
    document.querySelector(".confirmError").textContent = " ";
    document.querySelector("#valid").textContent = " ";



    const usernameRegex = /^[a-zA-Z0-9_]{3,16}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

   let  isValid = true

    let userCheck = usernameRegex.test(userInput.value)

    let emailCheck = emailRegex.test(email.value)

    let passwordCheck = passwordRegex.test(password.value)

    if(!userCheck){
        // document.querySelector(".userError").textContent = "Username is incorrect"
        isValid = false
        user.textContent = "Username must be 3-16 characters long and can only contain letters, numbers, and underscores."
    }

    if(!emailCheck){
        document.querySelector(".emailError").textContent = "Email is incorrect"
        isValid = false
    }
    if(!passwordCheck){
        // document.querySelector(".passError").textContent = "Password is incorrect"
        isValid = false
        ptr.textContent = "Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one special character."
    }

    if(password.value !== confirmPassword.value){
        isValid = false
        document.querySelector(".confirmError").textContent = "Password does not match "
    }
    if(isValid){
        document.querySelector("#valid").textContent = "Log in Successfully"
    }
    // The else block has been removed, isValid will only be set to false on errors.



})