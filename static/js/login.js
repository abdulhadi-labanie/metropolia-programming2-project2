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

    if (username === "") {
        return;
    }

    saveUsername(username);
    window.location.href = "mainMenu.html";
}

document.addEventListener("DOMContentLoaded", initLoginPage);
