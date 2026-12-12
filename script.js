
document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let dob = document.getElementById("dob").value;
    let gender = document.getElementById("gender").value;
    let address = document.getElementById("address").value.trim();
    let course = document.getElementById("course").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    message.style.color = "red";

    if (!name || !email || !phone || !dob ||
        !gender || !address || !course ||
        !password || !confirmPassword) {

        message.innerText = "Please fill all the fields!";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        message.innerText = "Enter a valid 10-digit mobile number!";
        return;
    }

    if (new Date(dob) >= new Date()) {
        message.innerText = "Please enter a valid date of birth!";
        return;
    }

    if (password.length < 6) {
        message.innerText = "Password must contain at least 6 characters!";
        return;
    }

    if (password !== confirmPassword) {
        message.innerText = "Passwords do not match!";
        return;
    }

    message.style.color = "green";

    message.innerText =
        "Registration Successful! Welcome, " + name + "!";

    alert("Student Registered Successfully!");

    document.getElementById("studentForm").reset();

});
