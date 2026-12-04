/**
 * Purpose: Check if the character's next coordinates cross the canvas borders.
 * Parameters: nextX (Number), nextY (Number), character (Object), canvasBounds (Object)
 * Return: Boolean (true if colliding with border, false otherwise)
 * Calls: None
 */
export function checkBorderCollision(nextX, nextY, character, canvasBounds) {
    const borderLeft = 0;
    const borderTop = 0;
    const borderRight = canvasBounds.width - character.width;
    const borderBottom = canvasBounds.height - character.height;

    if (nextX < borderLeft) {
        return true;
    }
    if (nextX > borderRight) {
        return true;
    }
    if (nextY < borderTop) {
        return true;
    }
    if (nextY > borderBottom) {
        return true;
    }

    return false;
}

/**
 * Purpose: Check if the character's next coordinates collide with any item on the field.
 * Parameters: nextX (Number), nextY (Number), character (Object), items (Array<Object>)
 * Return: Boolean (true if colliding with an object, false otherwise)
 * Calls: None
 */
export function checkObjectsCollision(nextX, nextY, character, items) {
    for (let i = 0; i < items.length; i++) {
        const item = items[i];

        const overlapX = nextX < item.x + item.size && nextX + character.width > item.x;
        const overlapY = nextY < item.y + item.size && nextY + character.height > item.y;

        if (overlapX && overlapY) {
            return true;
        }
    }

    return false;
}

export function checkConveyorCollision(nextX, nextY, character, conveyorParts){
for (let i = 0; i < conveyorParts.length; i++) {
        const part = conveyorParts[i];

        const overlapX = nextX < part.x + part.width && nextX + character.width > part.x;
        const overlapY = nextY < part.y + part.height && nextY + character.height > part.y;
        if (overlapX && overlapY) {
            return true;
        }
    }
    return false;
}

/**
 * Purpose: Calculate the character's new (x, y) coordinates if no border or object collision occurs.
 * Parameters: character (Object), direction (Object), canvasBounds (Object), items (Array<Object>)
 * Return: Object ({ x: Number, y: Number })
 * Calls: checkBorderCollision(), checkObjectsCollision()
 */
export function calculateCharacterPosition(character, direction, canvasBounds, items, conveyorParts) {
    const nextX = character.x + (direction.dx * character.speed);
    const nextY = character.y + (direction.dy * character.speed);

    const hitsBorder = checkBorderCollision(nextX, nextY, character, canvasBounds);
    const hitsObject = checkObjectsCollision(nextX, nextY, character, items);
    const hitConveyor = checkConveyorCollision(nextX, nextY, character, conveyorParts)

    if (hitsBorder === false && hitsObject === false && hitConveyor == false) {
        return { x: nextX, y: nextY };
    } else {
        return { x: character.x, y: character.y };
    }
}

/**
 * Purpose: Find the array index of the closest conveyor item within pickup range of the character.
 * Parameters: character (Object), conveyorItems (Array<Object>), pickupRange (Number)
 * Return: Number (Index of the nearby item, or -1 if none is within range)
 * Calls: None
 */
export function findNearbyConveyorItem(character, conveyorItems, pickupRange) {
    // To be implemented in Phase 2 (E key pickup)
    let itemId = -1;
    for(let count = 0; count < conveyorItems.length; count ++){
        const item = conveyorItems[count];
        const withinXrange = character.x <= item.x + item.size + pickupRange && character.x + character.width >= item.x - pickupRange;
        const withinYrange = character.y <= item.y + item.size + pickupRange && character.y + character.height >= item.y - pickupRange;
        
        if(withinXrange && withinYrange){
            itemId = count;
            break;
        }
    }
    return itemId
}

/**
 * Purpose: Check if the character is standing close enough to one of the four top sorting bins.
 * Parameters: character (Object), bins (Array<Object>), dropRange (Number)
 * Return: Object | null (The nearby bin object, or null if out of range)
 * Calls: None
 */
export function findNearbyBin(character, bins, dropRange) {
    for (const bin of bins) {
        const withinXRange =
            character.x <= bin.x + bin.size + dropRange &&
            character.x + character.width >= bin.x - dropRange;
        const withinYRange =
            character.y <= bin.y + bin.size + dropRange &&
            character.y + character.height >= bin.y - dropRange;

        if (withinXRange && withinYRange) {
            return bin;
        }
    }

    return null;
}

/**
 * Purpose: Verify if the dropped item matches the bin type and calculate bonus milliseconds to add.
 * Parameters: isCorrectBin (Boolean), currentBeltSpeed (Number)
 * Return: Number (Bonus time in milliseconds, or 0 if sorted into the wrong bin)
 * Calls: None
 */
export function calculateBonusTime(isCorrectBin, currentBeltSpeed) {
    // To be implemented in Phase 2 (Scoring & Bonus Time)
}
