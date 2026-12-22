
let counterValue = document.getElementById("count");

function increase(){
    let preValue = counterValue.textContent;
    let updateValue = parseInt(preValue)+1;
    counterValue.textContent = updateValue;
}

function decrease(){
    let preValue = counterValue.textContent;
    let updateValue = parseInt(preValue)-1;
    counterValue.textContent = updateValue;
}

function reset(){
    counterValue.textContent = 0;
}