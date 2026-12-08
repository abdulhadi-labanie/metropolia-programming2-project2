/**
 * Purpose: Clear the entire canvas before drawing the next frame.
 * Parameters: ctx (CanvasRenderingContext2D), width (Number), height (Number)
 * Return: void
 */
export function clearCanvas(ctx, width, height) {
    ctx.clearRect(0, 0, width, height);
}

/**
 * Purpose: Draw the conveyor belt, spawner box, MIXED WASTE zone, and the four top bins.
 * Parameters: ctx (CanvasRenderingContext2D), bins (Array<Object>)
 * Return: void
 */
export function drawEnvironment(ctx, conveyor) {
    // To be completed by the UI/Shapes team member
    for (let i = 0; i < conveyor.length; i++) {
        const conveyorBelt = conveyor[i];

        switch (conveyorBelt.type) {
            case 1:
                ctx.fillStyle = "#544a4a";
                break;
            case 2:
                ctx.fillStyle = "#373030";
                break;
        }

        ctx.fillRect(conveyorBelt.x, conveyorBelt.y, conveyorBelt.width, conveyorBelt.height);
    }

}

/**
 * Purpose: Draw all active trash items with their temporary colors (1: purple, 2: blue, 3: green, 4: yellow).
 * Parameters: ctx (CanvasRenderingContext2D), containersArray (Array<Object>)
 * Return: void
 */
export function drawContainers(ctx, containersArray) {
    for (let i = 0; i < containersArray.length; i++) {
        const item = containersArray[i];

        switch (item.type) {
            case 1:
                ctx.fillStyle = "purple"; // plastic
                break;
            case 2:
                ctx.fillStyle = "blue"; // glass
                break;
            case 3:
                ctx.fillStyle = "green"; // bio
                break;
            case 4:
                ctx.fillStyle = "yellow"; // cardboard
                break;
            default:
                ctx.fillStyle = "gray";
                break;
        }

        ctx.fillRect(item.x, item.y, item.size, item.size);
    }
}
let itemImage = new Image();
itemImage.src = new URL("../sprites/playerDown.png", import.meta.url).href;
export function drawItems(ctx, itemsArray) {
    for (let count = 0; count < itemsArray.length; count++) {
        const item = itemsArray[count];
        switch (item.type) {
            case 1:
                itemImage.src = new URL("../sprites/plastic.png", import.meta.url).href; // plastic
                ctx.drawImage(itemImage, item.x, item.y, item.size, item.size);
                break;
            case 2:
                itemImage.src = new URL("../sprites/glass.png", import.meta.url).href; // glass
                ctx.drawImage(itemImage, item.x, item.y, item.size, item.size);
                break;
            case 3:
                itemImage.src = new URL("../sprites/bio.png", import.meta.url).href; // bio
                ctx.drawImage(itemImage, item.x, item.y, item.size, item.size);
                break;
            case 4:
                itemImage.src = new URL("../sprites/cardboard.png", import.meta.url).href; // cardboard
                ctx.drawImage(itemImage, item.x, item.y, item.size, item.size);
                break;
        }
    }
}
/**
 * Purpose: Draw the player character as a red rectangle at its current coordinates.
 * Parameters: ctx (CanvasRenderingContext2D), character (Object)
 * Return: void
 */
let characterImage = new Image();
characterImage.src = new URL("../sprites/playerDown.png", import.meta.url).href;
export function drawCharacter(ctx, character, direction) {
    switch (direction.directionName) {
        case "up":
            characterImage.src = new URL("../sprites/playerUp.png", import.meta.url).href;
            ctx.drawImage(characterImage, character.x, character.y, character.width, character.height);
            break;
        case "down":
            characterImage.src = new URL("../sprites/playerDown.png", import.meta.url).href;
            ctx.drawImage(characterImage, character.x, character.y, character.width, character.height);
            break;
        case "left":
            characterImage.src = new URL("../sprites/playerLeft.png", import.meta.url).href;
            ctx.drawImage(characterImage, character.x, character.y, character.width, character.height);
            break;
        case "right":
            characterImage.src = new URL("../sprites/playerRight.png", import.meta.url).href;
            ctx.drawImage(characterImage, character.x, character.y, character.width, character.height);
            break;
    }
}
