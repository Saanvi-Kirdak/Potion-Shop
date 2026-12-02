let targetX = 350
let customerX = 600;
let customerImages = []
let customer;

class Customer {
    constructor(img) {
        this.img = img;
        this.x = 600;
        this.y = 150;
        this.targetX = targetX;
        this.speed = 5;
        this.potionCompleted = false;

    }

    motion(){

        if(this.x > this.targetX){
            this.x -= this.speed;
        }
        else{
            this.x = this.targetX;
        }
        if(this.potionCompleted === false){
        imageMode(CENTER);
        image(this.img, this.x, this.y);
        }

    }

    clicked(){
        if(dist(mouseX, mouseY, this.x, this.y) < 500){
        this.potionCompleted = true;
        }
    }
}

let potionOptions = [
    "Sleep Potion",
    "Death Potion",
    "Love Potion",
    "Transformation Potion",
    "Health Potion",
    "Invisibility Potion",
    "Holy Water"
];

function newCustomer(){
    let randomImg = random(customerImages);
    customer = new Customer(randomImg);

    // give the customer a random potion order
    customer.requestedPotion = random(potionOptions);
}

function showCustomerOrder() {
    if (!customer) return;

    push();

    //parchment textbox
    rectMode(CORNER);
    fill(248, 231, 194);
    stroke(125, 88, 55);
    strokeWeight(3);
    rect(12, 15, 205, 75, 12);

    //inner border
    noFill();
    stroke(190, 151, 102);
    strokeWeight(1);
    rect(18, 21, 193, 63, 8);

    //heading
    noStroke();
    fill(105, 70, 43);
    textFont("Georgia");
    textAlign(CENTER, CENTER);
    textSize(13);
    text("CUSTOMER ORDER", 114, 36);

    //requested potion
    fill(75, 48, 35);
    textSize(16);
    text(customer.requestedPotion, 114, 62);

    pop();
}

