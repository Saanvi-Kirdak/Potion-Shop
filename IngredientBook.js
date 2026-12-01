let pages = [];
let currentPage = 0;


let display = false;



function bookShow(){
    if(display === true){
imageMode(CENTER);
image(pages[currentPage], 250, 200);
    }
}
