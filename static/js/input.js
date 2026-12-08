const pressedKeys = {
    w: false,
    a: false,
    s: false,
    d: false
};

/**
 * Purpose: Bind keydown and keyup listeners for W/A/S/D movement and E interaction.
 * Parameters: onInteractCallback (Function)
 * Return: void
 */
export function initKeyboardControls(onInteractCallback) {
    document.addEventListener("keydown", function (event) {
        const key = event.key.toLowerCase();

        if (key === "w" || key === "a" || key === "s" || key === "d") {
            pressedKeys[key] = true;
        }

        if (key === "e" && !event.repeat) {
            if (typeof onInteractCallback === "function") {
                onInteractCallback();
            }
        }
    });

    document.addEventListener("keyup", function (event) {
        const key = event.key.toLowerCase();

        if (key === "w" || key === "a" || key === "s" || key === "d") {
            pressedKeys[key] = false;
        }
    });
}

/**
 * Purpose: Read currently pressed W/A/S/D keys and return movement directions.
 * Parameters: None
 * Return: Object ({ dx: Number, dy: Number })
 */
export function getMovementDirection() {
    let dx = 0;
    let dy = 0;
    let directionName = "down";
    if (pressedKeys.w) {
        dy = dy - 1;
        directionName = "up";
    }
    if (pressedKeys.s) {
        dy = dy + 1;
        directionName = "down";
    }
    if (pressedKeys.a) {
        dx = dx - 1;
        directionName = "left";
    }
    if (pressedKeys.d) {
        dx = dx + 1;
        directionName = "right";
    }

    return { dx: dx, dy: dy, directionName: directionName };
}
