import { createInitailGameState } from "./state.js";
import { initKeyboardControls, getMovementDirection } from "./input.js";
import { calculateCharacterPosition, findNearbyConveyorItem } from "./math.js";
import { showGameOverModal } from "./ui.js";
import { clearCanvas, drawContainers, drawCharacter, drawEnvironment, drawItems } from "./shapes.js";

let gameState = null;
let canvas = null;
let ctx = null;
const itemSpawnInterval = 3000;
let spawnTime;
let itemAmount = 0;// can't be more than 4 at the same time
let itemPickedUp = false;
let pickeUpItemId;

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
    spawnTime = gameState.startTime + itemSpawnInterval;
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
    let seconds = Math.floor((remainingMs / 1000) % 60);
    display.textContent = `0: ${seconds}`;
    if (seconds === 0) {
        seconds = 0;
    }
}

function spawnItem(){//checks if enough time has passed to spawn 
    const now = Date.now();
    if(now >= spawnTime){
        spawnTime = spawnTime + itemSpawnInterval;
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
    if (canSpawnItem == true && itemAmount<4){
        let newItem = { type: Math.floor(Math.random() * 5), x: canvas.width / 2 + 370, y: canvas.height / 2 + 215, size: 40 }
        gameState.items.push(newItem);
        itemAmount++;
        console.log(gameState.items)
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
    drawCharacter(ctx, gameState.character);
    drawEnvironment(ctx, gameState.conveyorBelt);
    if(gameState.items!=[]){
        drawItems(ctx, gameState.items)
    }
    if(gameState.items!=[]){
        console.log('vlknfkdhj')
        for(let itemId=0; itemId<gameState.items.length; itemId++){
            if(itemId!=pickeUpItemId){
                if(gameState.items[itemId].x<=0){
                    gameState.items[itemId].x = canvas.width / 2 + 370
                }
                gameState.items[itemId].x = gameState.items[itemId].x-3;
            }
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
        itemPickedUp = false
    }else{
        let pickupRange = 20;
        let nearbyItem = findNearbyConveyorItem(gameState.character, gameState.items, pickupRange);
        if(nearbyItem!=-1){
            console.log(nearbyItem)
            pickeUpItemId = nearbyItem;
            itemPickedUp = true;
        }else{
            console.log("fuck you")
        }
    }
    console.log(itemPickedUp)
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
