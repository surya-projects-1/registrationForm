let inputElementText = document.getElementById("inputTextElement");
let inputElementEmail = document.getElementById("inputEmailElement");
let inputElementPhone = document.getElementById("inputPhoneElement");
let inputElementPassword = document.getElementById("inputPasswordElement");
let inputElementConfirmPassword = document.getElementById("inputConfirmPasswordElement");
let errorMsgElementText = document.getElementById("errorMsgTextElement");
let errorEmailElement = document.getElementById("errorMsgEmailElement");
let errorPhoneElement = document.getElementById("errorMsgPhoneElement");
let errorPasswordElement = document.getElementById("errorMsgPasswordElement");
let errorConfirmPasswordElement = document.getElementById("errorMsgConfirmPasswordElement");
let submitBtn = document.getElementById("submit-button");


function validateText() {
    if(inputElementText.value === "") {
        errorMsgElementText.textContent = "Full name is required";
        return false;
    } else {
        errorMsgElementText.textContent = "";
        return true;
    }
}

function validateEmail() {
    if(inputElementEmail.value === "") {
        errorEmailElement.textContent = "Email is required";
        return false;
    } 
    else if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(inputElementEmail.value)) {
        errorEmailElement.textContent = "Enter a valid email address";
        return false;
    }
    else {
        errorEmailElement.textContent = "";
        return true;
    }
}

function validatePhone() {
    if(inputElementPhone.value === "") {
        errorPhoneElement.textContent = "Phone number is required";
        return false;
    }
    else if(!/^[0-9]{10}$/.test(inputElementPhone.value)) {
        errorPhoneElement.textContent = "Please enter a valid 10-digit phone number";
        return false;
    }
    else {
        errorPhoneElement.textContent = "";
        return true;
    }
}

function validatePassword() {
    if(inputElementPassword.value === "") {
        errorPasswordElement.textContent = "Password is required";
        return false;
    } else {
        errorPasswordElement.textContent = "";
        return true;
    }
}

function validateConfirmPassword() {
    if(inputElementConfirmPassword.value === "") {
        errorConfirmPasswordElement.textContent = "Please confirm your password";
        return false;
    }
    else if(inputElementConfirmPassword.value !== inputElementPassword.value){
        errorConfirmPasswordElement.textContent = "Passwords do not match";
        return false;
    }
    else {
        errorConfirmPasswordElement.textContent = "";
        return true;
    }
}

inputElementText.addEventListener("change", validateText);
inputElementEmail.addEventListener("change", validateEmail);
inputElementPhone.addEventListener("change", validatePhone);
inputElementPassword.addEventListener("change", validatePassword);
inputElementConfirmPassword.addEventListener("change", validateConfirmPassword);

submitBtn.addEventListener("click", function(event) {
    let isNameValid = validateText();
    let isEmailValid = validateEmail();
    let isPhoneValid = validatePhone();
    let isPasswordValid = validatePassword();
    let isConfirmPasswordValid = validateConfirmPassword();

    if(isNameValid && isEmailValid && isPhoneValid && isPasswordValid && isConfirmPasswordValid) {
        alert("Registration Successfull");
    }
    else{
        event.preventDefault();
    }

})