import { saveUsername } from "./sessionStorage.js";

export function initLoginPage() {
    const form = document.querySelector("form");

    if (form !== null) {
        form.addEventListener("submit", handleLoginSubmit);
    }
}

export function handleLoginSubmit(event) {
    event.preventDefault();

    const nameInput = document.getElementById("name");
    const username = nameInput.value.trim();

    if (username.length < 3 || username.length > 20) {
        alert("Username must be between 3 and 20 characters.");
        return;
    }

    const validPattern = /^[a-zA-Z0-9 _-]+$/;
    if (!validPattern.test(username)) {
        alert("Username can only contain letters, numbers, spaces, - and _.");
        return;
    }

    saveUsername(username);
    window.location.href = "mainmenu.html";
}

document.addEventListener("DOMContentLoaded", initLoginPage);
