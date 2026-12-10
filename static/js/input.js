const pressedKeys = {
    up: false,
    down: false,
    left: false,
    right: false
};

/**
- Purpose: Bind keydown and keyup listeners for W/A/S/D (any keyboard layout), Arrow keys, and E interaction.
- Parameters: onInteractCallback (Function)
- Return: void
 */
export function initKeyboardControls(onInteractCallback) {
    document.addEventListener("keydown", function (event) {
        switch (event.code) {
            case "KeyW":
            case "ArrowUp":
                pressedKeys.up = true;
                break;
            case "KeyS":
            case "ArrowDown":
                pressedKeys.down = true;
                break;
            case "KeyA":
            case "ArrowLeft":
                pressedKeys.left = true;
                break;
            case "KeyD":
            case "ArrowRight":
                pressedKeys.right = true;
                break;
            case "KeyE":
                if (!event.repeat && typeof onInteractCallback === "function") {
                    onInteractCallback();
                }
                break;
        }
    });

    document.addEventListener("keyup", function (event) {
        switch (event.code) {
            case "KeyW":
            case "ArrowUp":
                pressedKeys.up = false;
                break;
            case "KeyS":
            case "ArrowDown":
                pressedKeys.down = false;
                break;
            case "KeyA":
            case "ArrowLeft":
                pressedKeys.left = false;
                break;
            case "KeyD":
            case "ArrowRight":
                pressedKeys.right = false;
                break;
        }
    });

    // Reset keys if the browser tab loses focus
    window.addEventListener("blur", function () {
        pressedKeys.up = false;
        pressedKeys.down = false;
        pressedKeys.left = false;
        pressedKeys.right = false;
    });
}

/**
- Purpose: Read currently pressed movement keys and return movement vector (resets to "down" when idle).
- Parameters: None
- Return: Object ({ dx: Number, dy: Number, directionName: String })
 */
export function getMovementDirection() {
    let dx = 0;
    let dy = 0;
    let directionName = "down";

    if (pressedKeys.up) {
        dy -= 1;
        directionName = "up";
    }
    if (pressedKeys.down) {
        dy += 1;
        directionName = "down";
    }
    if (pressedKeys.left) {
        dx -= 1;
        directionName = "left";
    }
    if (pressedKeys.right) {
        dx += 1;
        directionName = "right";
    }

    return { dx: dx, dy: dy, directionName: directionName };
}
