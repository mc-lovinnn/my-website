function toggleInfo(button) {

    const section = button.parentElement;
    const symbol = button.querySelector(".info-symbol");

    section.classList.toggle("open");

    if (section.classList.contains("open")) {
        symbol.textContent = "−";
    } else {
        symbol.textContent = "+";
    }
}