/**
 * Purpose: Convert remaining milliseconds into MM:SS format (e.g., 0:30) and update the timer element in HTML.
 * Parameters: timeLeftMs (Number)
 */
export function updateTimerDisplay(timeLeftMs) {

}

/**
 * Purpose: Display the Game Over modal and populate it with the player's final round statistics.
 * Parameters: playerData (Object)
 */
export function showGameOverModal(playerData) {

    const modal = document.querySelector("#gameover-modal");
    const playAgain = document.getElementById("play-again");
    const mainMenu = document.getElementById("main-menu");

        modal.classList.add("show");
        document.getElementById("player-username").innerText =
            playerData.username;

        document.getElementById("player-score").textContent = 
            playerData.score;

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
 */
export function renderScoreboardTable(playersList) {
    const tbody = document.getElementById("leaderboard-body");
    if (tbody === null) {
        return;
    }

    tbody.innerHTML = "";

    if (!playersList || playersList.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="empty-message">No scores recorded yet.</td></tr>';
        return;
    }

    // Sort players from highest score to lowest
    playersList.sort(function (a, b) {
        return b.score - a.score;
    });

    // Display maximum 10 players (or fewer if less than 10 exist)
    let maxRows = playersList.length;
    if (maxRows > 10) {
        maxRows = 10;
    }

    for (let i = 0; i < maxRows; i++) {
        const player = playersList[i];
        const rank = i + 1;
        const timeText = (player.timePlayedMs / 1000).toFixed(1) + "s";

        const row = document.createElement("tr");

        if (rank === 1) {
            row.className = "rank-gold";
        } else if (rank === 2) {
            row.className = "rank-silver";
        } else if (rank === 3) {
            row.className = "rank-bronze";
        }

        const rankCell = document.createElement("td");
        rankCell.className = "col-rank";
        rankCell.textContent = "#" + rank;

        const nameCell = document.createElement("td");
        nameCell.className = "col-username";
        nameCell.textContent = player.username;

        const timeCell = document.createElement("td");
        timeCell.className = "col-time";
        timeCell.textContent = timeText;

        const scoreCell = document.createElement("td");
        scoreCell.className = "col-score";
        scoreCell.textContent = player.score;

        row.appendChild(rankCell);
        row.appendChild(nameCell);
        row.appendChild(timeCell);
        row.appendChild(scoreCell);

        tbody.appendChild(row);
    }
}
