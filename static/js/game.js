import { createInitailGameState } from "./state.js";
import { initKeyboardControls, getMovementDirection } from "./input.js";
import { calculateCharacterPosition, findNearbyBin, findNearbyConveyorItem } from "./math.js";
import { showGameOverModal } from "./ui.js";
import { clearCanvas, drawContainers, drawCharacter, drawEnvironment, drawItems } from "./shapes.js";
import { postPlayerResultAPI } from "./api.js";

let gameState = null;
let canvas = null;
let ctx = null;
let spawnTime;
let itemAmount = 0;// can't be more than 10 at the same time
let itemPickedUp = false;
let pickeUpItemId = null;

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
    spawnTime = gameState.startTime + gameState.spawnIntervalMs;    
    console.log(gameState)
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

    const display = document.getElementById("play-time");
    let minutes = Math.floor(remainingMs / 60000)
    let seconds = Math.floor((remainingMs / 1000) % 60);
            if (seconds < 0) {
            seconds = 0;
        }   if (minutes < 0) {
            minutes = 0;
        }
    display.textContent = `${minutes} : ${seconds}`;
}

function spawnItem(){//checks if enough time has passed to spawn 
    const now = Date.now();
    if(now >= spawnTime){
        spawnTime = spawnTime + gameState.spawnIntervalMs;
        return true
    }else{
        return false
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
    let canSpawnItem = spawnItem();
    const spawnX = canvas.width - 120;
    const isSpawnClear = gameState.items.every(item => Math.abs(item.x - spawnX) > 100);
    if (canSpawnItem === true && gameState.items.length < gameState.maxItemsOnBelt && isSpawnClear) {
        const newItem = {type: Math.floor(Math.random() * 4) + 1, x: spawnX,y: canvas.height / 2 + 215, size: 40};
        gameState.items.push(newItem);
        gameState.playerData.itemsSpawnedCount += 1;
    }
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
    drawCharacter(ctx, gameState.character, direction);
    drawEnvironment(ctx, gameState.conveyorBelt);

    if(gameState.items.length > 0){
        drawItems(ctx, gameState.items)
    }

    if(gameState.items.length > 0){
        for (let itemId = gameState.items.length - 1; itemId >= 0; itemId--) {
            if (itemId !== pickeUpItemId && gameState.items[itemId].y >= canvas.height / 2 + 200) {
                gameState.items[itemId].x -= gameState.beltSpeed;

                if (gameState.items[itemId].x <= 80) {
                        gameState.items.splice(itemId, 1);
                        if (pickeUpItemId !== null && pickeUpItemId > itemId) {
                            pickeUpItemId--;
                        }
                    }
                }
        }
        if(itemPickedUp == true && pickeUpItemId!=null){
            gameState.items[pickeUpItemId].x = gameState.character.x;
            gameState.items[pickeUpItemId].y = gameState.character.y+10;
        }
    }

    if (itemPickedUp && pickeUpItemId !== null) {
        const nearbyBin = findNearbyBin(gameState.character, gameState.conveyorItems, 20);
        if (nearbyBin !== null && gameState.items[pickeUpItemId] && nearbyBin.type == gameState.items[pickeUpItemId].type) {
            gameState.items.splice(pickeUpItemId, 1);
            itemPickedUp = false;
            pickeUpItemId = null;

            gameState.playerData.correctlySortedCount += 1;
            gameState.playerData.score = calculateScore(gameState.playerData.score);            
            addBonusTime(gameState.bonusTimeMs);
        }
    }
}

/**
 * Purpose: Handle the E key action to pick up a nearby conveyor item or drop a carried item into a matching bin.
 * Parameters: None
 * Return: void
 */
export function handleCharacterInteract() {
    if(itemPickedUp == true){
        // itemPickedUp = false
        // pickeUpItemId = null;
        return;
    }else{
        let pickupRange = 20;
        let nearbyItem = findNearbyConveyorItem(gameState.character, gameState.items, pickupRange);
        if(nearbyItem !== -1){
            console.log(nearbyItem)
            pickeUpItemId = nearbyItem;
            itemPickedUp = true;
        }else{
            console.log("False")
        }
    }
}

/**
 * Purpose: Extend the round's target endTime when the player sorts an item into the correct bin.
 * Parameters: bonusMs (Number)
 * Return: void
 */
export function addBonusTime(bonusMs) {
    gameState.endTime = gameState.endTime + bonusMs;
}

export function calculateScore(currentScore, pointsPerItem = 100) {
    const display = document.getElementById("scores");
    let scores = currentScore + pointsPerItem;
    display.textContent = scores;
    return currentScore + pointsPerItem; 
}

export function calculateFinalScore(currentScore, timePlayedMs) {
    const timeBonus = Math.min(99, Math.floor(99 * (timePlayedMs / (timePlayedMs + 30000))));
    return currentScore + timeBonus;
}

/**
 * Purpose: Execute post-game actions once time expires (show Game Over modal and POST playerData to backend).
 * Parameters: None
 * Return: Promise<void>
 */
async function handleGameOver() {
    gameState.playerData.score = calculateFinalScore(
        gameState.playerData.score,
        gameState.playerData.timePlayedMs
    );

    console.log("Game Over! Final Data:", gameState.playerData);

    showGameOverModal(gameState.playerData);
    await postPlayerResultAPI(gameState.playerData);
}
