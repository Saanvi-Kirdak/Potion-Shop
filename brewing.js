let selectedIngredientNames = [];
let brewedPotionName = "";
let brewMessage = "";

class DraggableIngredient{
    constructor(img,x,y, name){
        this.img = img;
        this.x = x;
        this.y = y;
        this.name = name;

        this.boxX = x;
        this.boxY = y;
        this.isDragging = false;
        this.inCauldron = false;
    }

    show() {
        if(this.isDragging || this.inCauldron) {
            imageMode(CENTER);
            image(this.img, this.x, this.y);
        }
    }

    clicked() {
        if(!this.inCauldron &&
            dist(mouseX, mouseY, this.boxX, this.boxY) <= 30) {
            this.isDragging = true;
        }
    }

    dragged() {
        if(this.isDragging) {
            this.x = mouseX - 60;
            this.y = mouseY - 10;
        }
    }

    release() {
        if (!this.isDragging) return;

        this.isDragging = false;

        // Checks whether the ingredient was dropped in the cauldron
        if (mouseX >= 200 && mouseX <= 300 &&
            mouseY >= 300 && mouseY <= 370) {

                this.inCauldron = true;
                this.x = mouseX;
                this.y = mouseY;

                selectedIngredientNames.push(this.name);

                console.log("Ingredient in cauldron:", selectedIngredientNames);
            } else {
                // returns ingredients to its shelf
                this.x = this.boxX;
                this.y = this.boxY;
            }
    }
}

function mousePressed() {
    //check if Brew button was clicked
    if (mouseX >= 200 && mouseX <= 300 &&
        mouseY >= 372 && mouseY <= 398) {
        brewPotion();
        return;
    }
    if(dist(mouseX, mouseY, 80, 350 ) <= 30){
display = true;
}

    gooArea.clicked();
    safArea.clicked();
    mintArea.clicked();
    lizzardArea.clicked();
    eyesArea.clicked();
    sugarArea.clicked();
    bloodArea.clicked();
    waterArea.clicked();
    cinArea.clicked();
}

function keyPressed(){
    if(key === 'c'){
        customer.clicked();
    }
   if(key === RIGHT_ARROW){
        currentPage = (currentPage + 1) % pages.length;
    }
    if(key === 'Enter'){
        display = false;
    }

}

function mouseDragged(){
    gooArea.dragged();
    safArea.dragged();
    mintArea.dragged();
    lizzardArea.dragged();
    eyesArea.dragged();
    sugarArea.dragged();
    bloodArea.dragged();
    waterArea.dragged();
    cinArea.dragged();
}

function mouseReleased(){
    gooArea.release();
    safArea.release();
    mintArea.release();
    lizzardArea.release();
    eyesArea.release();
    sugarArea.release();
    bloodArea.release();
    waterArea.release();
    cinArea.release();
}

function brewPotion() {
    if (selectedIngredientNames.length === 0) {
        brewMessage = "Add ingredients first!";
        return;
    }

    let potion = new Potion([...selectedIngredientNames]);

    brewedPotionName = potion.name;

    if (potion.name === "Not a Potion") {
        brewMessage = "Oops! Try another combnation.";
    } else {
        brewMessage = "You made: " + potion.name + "!";
    }

    console.log(brewMessage);
}

function showBrewUI() {
    //Brew button
    rectMode(CENTER);
    fill(160, 120, 190);
    stroke(90, 65, 110);
    strokeWeight(2);
    rect(250, 385, 100, 25, 8);

    //button text
    noStroke();
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(14);
    text("BREW!", 250, 385);

    //brewing result message
    fill(255);
    textSize(13);
    text(brewMessage, 250, 275);

    rectMode(CORNER);
}