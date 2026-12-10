/**
 * Purpose: Send the final playerData object via a single POST request to the backend when the game ends.
 * Parameters: playerData (Object)
 * Return: Promise<Object> (Server response confirming save status)
 */
export async function postPlayerResultAPI(playerData) {
    try {
        const response = await fetch("/api/scores", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(playerData)
        });

        const result = await response.json();

        if(!response.ok){
            console.error("Failed to save score:", result.error);
            return null;
        }

        console.log("Server response:", result.message);
        return result;

    } catch (error) {
        console.error("Network error while sending score:", error);
        return null;
    }
}

/**
 * Purpose: Fetch the list of top player scores from the backend via GET for scoreboard.html.
 * Return: Promise<Array<Object>> (Array of player score records)
 */
export async function fetchLeaderboardAPI() {
    try {
        const response = await fetch("/api/scores", {
            method: "GET",
            headers: {
                "Accept": "application/json"
            }
        });

        if (!response.ok) {
            console.error("Failed to fetch leaderboard:", response.status);
            return null;
        }

        const scores = await response.json();
        return Array.isArray(scores) ? scores : [];

    } catch (error) {
        console.error("Network error while fetching leaderboard:", error);
        return null;
    }
}
