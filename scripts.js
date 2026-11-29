var greeting = document.getElementById("greeting");
var hour = new Date().getHours();

var message = "Good evening";

if (hour < 12) {
    message = "Good morning";
} else if (hour < 17) {
    message = "Good afternoon";
}

greeting.textContent = message + ", everyone 👋";