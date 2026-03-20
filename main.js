function checkAge() {
    let age = document.getElementById("age").value;
    if (Number(age) >= 18) {
        document.getElementById("result").innerHTML = "Status: You're eligible to vote";
    } 
    else {
        document.getElementById("result").innerHTML = "Status: You're still a minor";
    }
}