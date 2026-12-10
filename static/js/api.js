/**
 * Purpose: Send the final playerData object via a single POST request to the backend when the game ends.
 * Parameters: playerData (Object)
 * Return: Promise<Object> (Server response confirming save status)
 * Calls: fetch()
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
 * Parameters: None
 * Return: Promise<Array<Object>> (Array of player score records)
 * Calls: fetch()
 */
export async function fetchLeaderboardAPI() {

}
