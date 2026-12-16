// Show the visitor's own current year in the footer.
// Without JavaScript the page keeps the static year written in the HTML.
function showCurrentYear() {
    var yearElement = document.getElementById("year");
    if (yearElement === null) {
        return;
    }
    yearElement.textContent = String(new Date().getFullYear());
}

showCurrentYear();
