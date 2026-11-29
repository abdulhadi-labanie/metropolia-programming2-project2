import { drawConveyorItems, drawEnvironment } from "./shapes.js";

// setting up the game window
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// setting up the player
ctx.fillStyle = "red";
let player_x_pos = canvas.width/2 - 50;
let player_y_pos = canvas.height/2 - 50;
let player = ctx.fillRect(player_x_pos, player_y_pos, 50, 50);

// establishing borders for where the player can go
const borderRight = canvas.width - 50;
const borderLeft = 0;
const borderBottom = canvas.height - 50;
const borderTop = 0;

class Object{
    constructor(type, item_x_pos, item_y_pos, item_width, item_height){
        this.type = type;
        this.item_x_pos = item_x_pos
        this.item_y_pos = item_y_pos
        this.item_width = item_width
        this.item_height = item_height
    }
}

// Creating sorting bins - do we want this in a another file?
class Container extends Object{
    constructor(type, item_x_pos, item_y_pos, item_width, item_height, container_type){
        super(type, item_x_pos, item_y_pos, item_width, item_height);
        this.container_type = container_type;
    }
    renderContainer(){
        let text;
        switch(this.type){
            case 1:
                ctx.fillStyle = "purple";//cardboard
                text = "Cardboard";
                break
            case 2:
                ctx.fillStyle = "blue";//glass
                text = "Glass"
                break
            case 3:
                ctx.fillStyle = "green";//bio
                text = "Bio"
                break
            case 4:
                ctx.fillStyle = "yellow";//plastic
                text = "Plastic"
                break
        }
        let container = ctx.fillRect(this.item_x_pos, this.item_y_pos, this.item_width, this.item_height);  
        // adding text on top of the containers
        ctx.fillStyle = "#000000"
        ctx.font = "20px Arial"
        ctx.fillText(text, this.item_x_pos, this.item_y_pos)
        console.log(this.item_x_pos, this.item_y_pos)

        return container;
    };
    
}

// Creating moving objects
class Item extends Object{
    constructor(type, item_x_pos, item_y_pos, item_width, item_height, item_type){
        super(type, item_x_pos, item_y_pos, item_width, item_height);
        this.item_type = item_type;
    }
    renderItem(){
        switch(this.type){
            case 1:
                ctx.fillStyle = "purple"; //cardboard
                break
            case 2:
                ctx.fillStyle = "blue"; // glass
                break
            case 3:
                ctx.fillStyle = "green"; // bio
                break
            case 4:
                ctx.fillStyle = "yellow"; // plastic
                break
        }
        let item = ctx.fillRect(this.item_x_pos, this.item_y_pos, this.item_width, this.item_height);
        return item;
    }
}

// creating a conveyor belt - it shows up in the consol but not on the screen
class Conveyor extends Object{
    constructor(item_x_pos, item_y_pos, item_width, item_height, conveyor_type){
        super(item_x_pos, item_y_pos, item_width, item_height);
        this.conveyor_type = conveyor_type;
    }
    renderConveyor(){
        
        ctx.fillStyle = "#232323";
        let conveyor = ctx.fillRect(this.item_x_pos, this.item_y_pos, this.item_width, this.item_height);
        console.log(this.item_x_pos, this.item_y_pos)
        return conveyor;

    }
}

var gameOver = false;
let object_array = []
function startGame(){
    if(gameOver==false){   
        // Drawing the containers to the game play window
        drawConveyorItems(ctx, object_array);
        let container = new Container(1, canvas.width/2-30-300 , canvas.height/2-300, 100, 90)
        container.renderContainer();
        object_array.push(container);
        console.log(container.item_x_pos, container.item_y_pos)
        let Container2 = new Container(2, canvas.width/2-30 -100, canvas.height/2-300, 100, 90)
        Container2.renderContainer();
        object_array.push(Container2);
        let item3 = new Container(3, canvas.width/2-30 +100, canvas.height/2-300, 100, 90)
        item3.renderContainer();
        object_array.push(item3);
        let item4 = new Container(4, canvas.width/2-30 +300, canvas.height/2-300, 100, 90)
        item4.renderContainer();
        object_array.push(item4);
        // Drawing the conoyer belt, not yet working
        drawEnvironment(ctx, object_array);
        let conveyor = new Conveyor(canvas.width/2 +100, canvas.height/2-300, 100, 200)
        conveyor.renderConveyor();
        object_array.push(conveyor);
    }
}
startGame()

function checkBorderCollision(buttonPress){
    switch(buttonPress){
        case "w":
            if(player_y_pos<=borderTop){
                return true
            }else{
                return false
            }
        case "s":
            if(player_y_pos>= borderBottom){
                return true
            }else{
                return false
            }
        case "a":
            if(player_x_pos<=borderLeft){
                return true
            }else{
                return false
            }
        case "d":
            if(player_x_pos>=borderRight){
                return true
            }else{
                return false
            }
    }
}


function checkObjectsCollision(buttonPress){
    let collides_with_item = false;
     let next_y_pos;
     let next_x_pos;
    switch(buttonPress){
        case "w":
            next_y_pos = player_y_pos-10;
            next_x_pos = player_x_pos;
            object_array.forEach(item=>{
                if(next_x_pos < item.item_x_pos + item.item_width &&
                    next_x_pos + 50 > item.item_x_pos &&
                    next_y_pos < item.item_y_pos + item.item_height &&
                    next_y_pos + 50 > item.item_y_pos){
                    collides_with_item = true
                }
            })
            if(collides_with_item == true){
                return true
            }else{
                return false
            }
        case "s":
            next_y_pos = player_y_pos+10;
            next_x_pos = player_x_pos;
            object_array.forEach(item=>{
                if(next_x_pos < item.item_x_pos + item.item_width &&
                    next_x_pos + 50 > item.item_x_pos &&
                    next_y_pos < item.item_y_pos + item.item_height &&
                    next_y_pos + 50 > item.item_y_pos){
                    collides_with_item = true
                }
            })
            if(collides_with_item == true){
                return true
            }else{
                return false
            }
        case "a":
            next_y_pos = player_y_pos;
            next_x_pos = player_x_pos-10;
            object_array.forEach(item=>{
                if(next_x_pos < item.item_x_pos + item.item_width &&
                    next_x_pos + 50 > item.item_x_pos &&
                    next_y_pos < item.item_y_pos + item.item_height &&
                    next_y_pos + 50 > item.item_y_pos){
                    collides_with_item = true
                }
            })
            if(collides_with_item == true){
                return true
            }else{
                return false
            }
        case "d":
            next_y_pos = player_y_pos;
            next_x_pos = player_x_pos+10;
            object_array.forEach(item=>{
                if(next_x_pos < item.item_x_pos + item.item_width &&
                    next_x_pos + 50 > item.item_x_pos &&
                    next_y_pos < item.item_y_pos + item.item_height &&
                    next_y_pos + 50 > item.item_y_pos){
                    collides_with_item = true
                }
            })
            if(collides_with_item == true){
                return true
            }else{
                return false
            }
        }
    }
document.addEventListener("keydown",(button)=>{
    let collides_with_boder;
    let collides_with_object;
    switch(button.key.toLowerCase()){
        case "w":
            collides_with_boder =  checkBorderCollision("w");
            collides_with_object =  checkObjectsCollision("w");
            if(collides_with_boder == false && collides_with_object==false){
                ctx.fillStyle = "red";
                ctx.clearRect(player_x_pos, player_y_pos, 50, 50);
                player_y_pos-=10;
                player = ctx.fillRect(player_x_pos, player_y_pos, 50, 50);
            }
            break
        case "a":
            collides_with_boder =  checkBorderCollision("a");
            collides_with_object =  checkObjectsCollision("a");
            if(collides_with_boder == false && collides_with_object==false){
                ctx.fillStyle = "red";
                ctx.clearRect(player_x_pos, player_y_pos, 50, 50);
                player_x_pos-=10;
                player = ctx.fillRect(player_x_pos, player_y_pos, 50, 50);
            }
            break
        case "s":
            collides_with_boder =  checkBorderCollision("s");
            collides_with_object =  checkObjectsCollision("s");
            if(collides_with_boder == false && collides_with_object==false){
                ctx.fillStyle = "red";
                ctx.clearRect(player_x_pos, player_y_pos, 50, 50);
                player_y_pos+=10;
                player = ctx.fillRect(player_x_pos, player_y_pos, 50, 50);
            }
            break
        case "d":
            collides_with_boder =  checkBorderCollision("d");
            collides_with_object =  checkObjectsCollision("d");
            if(collides_with_boder == false && collides_with_object==false){
                ctx.fillStyle = "red";
                ctx.clearRect(player_x_pos, player_y_pos, 55, 55);
                player_x_pos+=10;
                player = ctx.fillRect(player_x_pos, player_y_pos, 50, 50);
            }
            break
    }
    console.log(player_x_pos, player_y_pos, collides_with_boder, collides_with_object)
})

//export async function triggerGameOver() {
/**
 * Purpose: End the round when time reaches zero, update the local user JSON, sync it to the server via POST, and re-fetch via GET to confirm synchronization.
 * Parameters: None.
 * Return: Promise<void>
 * Calls: showGameOverScreen(), appendRoundToLocalUserJson(), syncUserJsonToAPI(), fetchUserJsonAPI(), saveUserJsonToStorage(), displayErrorMessage()
 */

//}