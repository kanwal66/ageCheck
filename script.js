var num = +prompt("Enter your age");

if (isNaN(num)) {
    alert("Please enter a valid number.");
} else if (num < 18) {
    alert("You are a minor.");
} else if (num >= 18 && num < 60) {
    alert("You are an adult.");
} else {
    alert("You are a senior.");
}
