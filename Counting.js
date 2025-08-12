let countChild = document.getElementById("countChild");   // get the element by id Count:0

let btn = document.getElementById("clickBtn");            // get the element by id Click
let btn2 = document.getElementById("clickBtnmse");        // get the element by id Minus

let count = 0;                                            // count 

btn.addEventListener('click',()=>{                       // add clickeventes and call back function(Ascencronus) [A function takes another function as an arqument execute it latter in the function ]
    count++;                                             // increment count
    countChild.innerHTML=`<h1>Count:${count}</h1>`       // update count in the html [`` backtick] 
})

btn2.addEventListener('click',()=>{                       
    count--;                                             // decrement count
    countChild.innerHTML=`<h1>Count:${count}</h1>`

})