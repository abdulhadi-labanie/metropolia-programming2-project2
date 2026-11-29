/**
 * Purpose: Save the player's username in sessionStorage when entered on the login page.
 * Parameters: username (String)
 * Return: void
 * Calls: sessionStorage.setItem()
 */
export function saveUsername(username) {
    sessionStorage.setItem("playerUsername", username);
}

/**
 * Purpose: Retrieve the saved username from sessionStorage when opening the menu or game page.
 * Parameters: None
 * Return: String | null (The player's username, or null if not set)
 * Calls: sessionStorage.getItem()
 */
export function getUsername() {
    return sessionStorage.getItem("playerUsername");
}

/**
 * Purpose: Remove the player's username from sessionStorage on logout.
 * Parameters: None
 * Return: void
 * Calls: sessionStorage.removeItem()
 */
export function clearUsername() {
    sessionStorage.removeItem("playerUsername");
}
