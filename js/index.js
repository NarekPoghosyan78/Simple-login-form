const form = document.getElementById('form')
const email = document.querySelector("#email-box");
const password = document.querySelector("#password-box");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    if(!email.value || !password.value){
        alert("Fill all fields");
        return;
    }

    console.log(email.value);
    console.log(password.value);
});