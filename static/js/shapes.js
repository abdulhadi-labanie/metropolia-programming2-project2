/**
- Purpose: Preload an image asset once and return the HTMLImageElement.
- Parameters: relativePath (String)
- Return: HTMLImageElement
 */
function loadSprite(relativePath) {
    const img = new Image();
    img.src = new URL(relativePath, import.meta.url).href;
    return img;
}

const ITEM_SPRITES = {
    1: loadSprite("../sprites/plastic.png"),   // plastic
    2: loadSprite("../sprites/glass.png"),     // glass
    3: loadSprite("../sprites/bio.png"),       // bio
    4: loadSprite("../sprites/cardboard.png")  // cardboard
};

const CONTAINER_SPRITES = {
    1: loadSprite("../sprites/plasticBin.png"),   // plastic
    2: loadSprite("../sprites/glassBin.png"),     // glass
    3: loadSprite("../sprites/bioBin.png"),       // bio
    4: loadSprite("../sprites/cardboardBin.png")  // cardboard
};

const CHARACTER_SPRITES = {
    up: loadSprite("../sprites/playerUp.png"),
    down: loadSprite("../sprites/playerDown.png"),
    left: loadSprite("../sprites/playerLeft.png"),
    right: loadSprite("../sprites/playerRight.png")
}

/**
 * Purpose: Clear the entire canvas before drawing the next frame.
 * Parameters: ctx (CanvasRenderingContext2D), width (Number), height (Number)
 */
export function clearCanvas(ctx, width, height) {
    ctx.clearRect(0, 0, width, height);
}

/**
 * Purpose: Draw the conveyor belt, spawner box, MIXED WASTE zone, and the four top bins.
 * Parameters: ctx (CanvasRenderingContext2D), bins (Array<Object>)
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
- Purpose: Draw all sorting containers using their preloaded sprites (with colored squares as fallback).
- Parameters: ctx (CanvasRenderingContext2D), containersArray (Array<Object>)
 */
export function drawContainers(ctx, containersArray) {
    for (let i = 0; i < containersArray.length; i++) {
        const item = containersArray[i];
        const sprite = CONTAINER_SPRITES[item.type];

        if (sprite && sprite.complete && sprite.naturalWidth > 0) {
            ctx.drawImage(sprite, item.x, item.y, item.size, item.size);
        } else {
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
}

/**
- Purpose: Draw each trash item using its preloaded sprite according to item.type.
- Parameters: ctx (CanvasRenderingContext2D), itemsArray (Array<Object>)
 */
export function drawItems(ctx, itemsArray) {
    for (let count = 0; count < itemsArray.length; count++) {
        const item = itemsArray[count];
        const sprite = ITEM_SPRITES[item.type];

        if (sprite && sprite.complete && sprite.naturalWidth > 0) {
            ctx.drawImage(sprite, item.x, item.y, item.size, item.size);
        }
    }
}

/**
- Purpose: Draw the player character using the preloaded directional sprite.
- Parameters: ctx (CanvasRenderingContext2D), character (Object), direction (Object)
 */
export function drawCharacter(ctx, character, direction) {
    const sprite = CHARACTER_SPRITES[direction.directionName] || CHARACTER_SPRITES.down;

    if (sprite && sprite.complete && sprite.naturalWidth > 0) {
        ctx.drawImage(sprite, character.x, character.y, character.width, character.height);
    }
}
