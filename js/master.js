let imgscr = document.querySelector(".imgscr img")
let smollimg = document.querySelectorAll(".smollimg img")
let canter = document .querySelector (".canter")
// console.log(canter);


for(let i =0; i<smollimg.length;i++) {
    smollimg[i].addEventListener("click",function(){
        canter.style.display =  "flex"
        let imgSc = imgscr.src
        imgscr.src = smollimg[i].src
        smollimg[i].src = imgSc
    })
}

canter.addEventListener("click", function() {
            canter.style.display =  "none"

})