let pages = [];
let pageOne;
let pageTwo;
let pageThree;
let pageFour;

let display = false;



function bookShow(){
imageMode(CENTER);
image(pageOne, 250, 200);
}

if(mouseClicked() && dist(mouseX, mouseY, 80, 350 ) <= 30){
display = true;
bookShow();
}
