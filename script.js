function updateClock() {
    var now = new Date();
    var timeString = now.toLocaleTimeString();
    document.getElementById("digitalClock").innerHTML = "Time: " + timeString;
}

setInterval(updateClock, 1000);

function toggleDarkMode() {
    var element = document.body;
    element.classList.toggle("dark-theme");

    var btn = document.getElementById("themeBtn");
    if (element.classList.contains("dark-theme")) {
        btn.innerHTML = "☀️ Light Mode";
    } else {
        btn.innerHTML = "🌙 Dark Mode";
    }
}

var rows = document.getElementsByTagName("tr");

for (var i = 0; i < rows.length; i++) {
    rows[i].onclick = function() {
        this.classList.toggle("highlight-row");
    };
}