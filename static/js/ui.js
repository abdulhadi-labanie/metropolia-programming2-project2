/**
 * Purpose: Convert remaining milliseconds into MM:SS format (e.g., 0:30) and update the timer element in HTML.
 * Parameters: timeLeftMs (Number)
 * Return: void
 * Calls: None
 */
export function updateTimerDisplay(timeLeftMs) {

}

/**
 * Purpose: Display the Game Over modal and populate it with the player's final round statistics.
 * Parameters: playerData (Object)
 * Return: void
 * Calls: None
 */
export function showGameOverModal(playerData) {

    const modal = document.querySelector("#gameover-modal");
    const playAgain = document.getElementById("play-again");
    const mainMenu = document.getElementById("main-menu");

        modal.classList.add("show");
        document.getElementById("player-username").innerText =
            playerData.username;

        //document.getElementById("#player-score").textContent =
            //playerData.score;

        document.getElementById("player-time").textContent =
            playerData.timePlayedMs / 1000;

        playAgain.addEventListener("click", function () {
            location.reload();
            modal.classList.remove("show");
        });

        mainMenu.addEventListener("click", function () {
            window.location.href = "mainmenu.html";
            modal.classList.remove("show");
        });
}


/**
 * Purpose: Render rows of top players and their best scores into the scoreboard HTML table.
 * Parameters: playersList (Array<Object>)
 * Return: void
 * Calls: None
 */
export function renderScoreboardTable(playersList) {

}
