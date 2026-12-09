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

        // items settings
        bonusTimeMs: 1700,
        maxItemsOnBelt: 4,
        beltSpeed: 3.5,
        spawnIntervalMs: 1500,

        canvasBounds: {
            width: canvasWidth,
            height: canvasHeight
        },
        
        // API POST this for backend
        playerData: {
            username: savedUsername,
            timePlayedMs: 0,
            timeLeftMs: 30000,
            itemsSpawnedCount: 0,
            correctlySortedCount: 0,
            score: 0
        },

        character: {
            x: canvasWidth / 2 - 50,
            y: canvasHeight / 2 - 50,
            width: 100,
            height: 100,
            speed: 5,
            carriedItem: null
        },

        // Temporary test items migrated from teammate's code
        conveyorItems: [
            { type: 1, x: canvasWidth / 2 - 450, y: canvasHeight / 2 - 50, size: 80 },
            { type: 2, x: canvasWidth / 2 + 370, y: canvasHeight / 2 - 250, size: 80 },
            { type: 3, x: canvasWidth / 2 - 450, y: canvasHeight / 2 - 250, size: 80 },
            { type: 4, x: canvasWidth / 2 + 370, y: canvasHeight / 2 - 50, size: 80 }
        ],

        conveyorBelt: [
            { type: 1, x: canvasWidth / 2 - 400, y: canvasHeight / 2 + 200, width: 900, height: 80 },
            { type: 2, x: canvasWidth / 2 - 450, y: canvasHeight / 2 + 175, width: 80, height: 125},
            { type: 2, x: canvasWidth / 2 + 370, y: canvasHeight / 2 + 175, width: 80, height: 125}
        ],
        items:[
            
        ]
    };
}
