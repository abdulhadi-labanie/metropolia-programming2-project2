/**
 * Purpose: Create and return the initial state object for a new game round.
 * Parameters: savedUsername (String), canvasWidth (Number), canvasHeight (Number)
 * Return: Object (Initial gameState)
 */
export function createInitailGameState(savedUsername, canvasWidth, canvasHeight) {
    const now = Date.now();

    return {
        isRunning: true,
        startTime: now,
        endTime: now + 30000,

        canvasBounds: {
            width: canvasWidth,
            height: canvasHeight
        },

        playerData: {
            username: savedUsername,
            timePlayedMs: 0,
            timeLeftMs: 30000,
            itemsSpawnedCount: 4,
            correctlySortedCount: 0
        },

        character: {
            x: canvasWidth / 2 - 50,
            y: canvasHeight / 2 - 50,
            width: 50,
            height: 50,
            speed: 10,
            carriedItem: null
        },

        // Temporary test items migrated from teammate's code
        conveyorItems: [
            { type: 1, x: canvasWidth / 2 - 330, y: canvasHeight / 2 - 300, size: 40 },
            { type: 2, x: canvasWidth / 2 - 230, y: canvasHeight / 2 - 300, size: 40 },
            { type: 3, x: canvasWidth / 2 - 130, y: canvasHeight / 2 - 300, size: 40 },
            { type: 4, x: canvasWidth / 2 + 270, y: canvasHeight / 2 - 300, size: 40 }
        ]
    };
}
