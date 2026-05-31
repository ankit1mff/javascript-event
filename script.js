let btn1 = document.querySelector("#btn1");
btn1.onclick= ()=>{
    console.log("btn1 was clicked");
    let a=25;
    a++;
    console.log(a);
};

let box =document.querySelector("div");
box.onmouseover = ()=>{
    console.log("you are inside div");
};




// practics 1


let btn1 = document.querySelector("#btn1");
let currmode = "light"


btn1.addEventListener("click",()=>{
    if(currmode=== "light"){
        currmode="dark";
        document.querySelector("body").style.backgroundColor="black";

    }
    else{
        currmode="light";
         document.querySelector("body").style.backgroundColor="white";
    }
    console.log(currmode);
})
