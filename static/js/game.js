import { createInitailGameState } from "./state.js";
import { initKeyboardControls, getMovementDirection } from "./input.js";
import { calculateCharacterPosition } from "./math.js";
import { clearCanvas, drawContainers, drawCharacter, drawEnvironment } from "./shapes.js";
import { showGameOverModal } from "./ui.js";

let gameState = null;
let canvas = null;
let ctx = null;
const itemSpawnInterval = 5000;
let spawnTime ;

/**
 * Purpose: Initialize canvas, keyboard controls, game state, and start the main animation loop.
 * Parameters: username (String)
 * Return: void
 */
export function startGame(username) {
    canvas = document.getElementById("gameCanvas");
    ctx = canvas.getContext("2d");

    // Read exact 900x600 dimensions directly from index.html
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    initKeyboardControls(handleCharacterInteract);
    gameState = createInitailGameState(username, canvasWidth, canvasHeight);
    console.log(gameState.startTime)
    spawnTime = gameState.startTime+itemSpawnInterval;
    console.log(spawnTime)
    requestAnimationFrame(mainTimeContainer);
}

/**
 * Purpose: Calculate remaining and elapsed time in milliseconds and update gameState.playerData.
 * Parameters: None
 * Return: void
 */
function updateTime() {
    const now = Date.now();
    const remainingMs = gameState.endTime - now;
    if (remainingMs > 0) {
        gameState.playerData.timeLeftMs = remainingMs;
    } else {
        gameState.playerData.timeLeftMs = 0;
    }

    gameState.playerData.timePlayedMs = now - gameState.startTime;
}

function spawnItem(){//checks if enough time has passed to spawn 
    const now = Date.now();
    if(now >= spawnTime){
        console.log("item spawns")//put draw Items in here
        spawnTime = spawnTime + itemSpawnInterval;
    }
}

/**
 * Purpose: Main 60 FPS heartbeat loop that checks time expiration and drives active game steps.
 * Parameters: None
 * Return: void
 */
function mainTimeContainer() {
    if (!gameState.isRunning) {
        return;
    }

    updateTime();

    if (gameState.playerData.timeLeftMs <= 0) {
        gameState.isRunning = false;
        handleGameOver();
        return;
    }


    runActiveGameStep();
    spawnItem();
    requestAnimationFrame(mainTimeContainer);
}

/**
 * Purpose: Execute one frame of active gameplay by calling input, math, and shape modules.
 * Parameters: None
 * Return: void
 */
function runActiveGameStep() {
    const direction = getMovementDirection();

    const newPosition = calculateCharacterPosition(
        gameState.character,
        direction,
        gameState.canvasBounds,
        gameState.conveyorItems,
        gameState.conveyorBelt
    );

    gameState.character.x = newPosition.x;
    gameState.character.y = newPosition.y;

    clearCanvas(ctx, canvas.width, canvas.height);
    drawContainers(ctx, gameState.conveyorItems);
    drawCharacter(ctx, gameState.character);
    drawEnvironment(ctx, gameState.conveyorBelt);
}

/**
 * Purpose: Handle the E key action to pick up a nearby conveyor item or drop a carried item into a matching bin.
 * Parameters: None
 * Return: void
 */
export function handleCharacterInteract() {
    // To be implemented next
}

/**
 * Purpose: Extend the round's target endTime when the player sorts an item into the correct bin.
 * Parameters: bonusMs (Number)
 * Return: void
 */
export function addBonusTime(bonusMs) {
    gameState.endTime = gameState.endTime + bonusMs;
}

/**
 * Purpose: Execute post-game actions once time expires (show Game Over modal and POST playerData to backend).
 * Parameters: None
 * Return: Promise<void>
 */
async function handleGameOver() {
    console.log("Game Over! Final Data:", gameState.playerData);

    showGameOverModal(gameState.playerData);
}
