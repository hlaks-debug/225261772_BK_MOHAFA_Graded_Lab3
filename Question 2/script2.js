let list = document.getElementById("list");
let addBtn = document.getElementById("add");
let removeBtn = document.getElementById("remove");
let input = document.getElementById("item");
let removedDiv = document.getElementById("removedItems");
let countDiv = document.getElementById("count");

let removedCount = 0;

addBtn.onclick = function(){
    let text = input.value.trim();

    if(text === "") return;
    
    let li = document.createElement("li");

    li.textContent = text;

    list.appendChild(li);

    updateColors();

    input.value="";

}


function updateColors(){
    let items = list.getElementsByTagName("li");

    for(let i=0;i<items.length;i++){
        if(i % 2 === 0){
            items[i].style.backgroundColor = "white";
        }
        else{
        items[i].style.backgroundColor = "yellow";
        }
    }
}


removeBtn.onclick = function(){
    let text = input.value.trim().toLowerCase();

    let items = list.getElementsByTagName("li");

    for(let i=0;i<items.length;i++){
        if(items[i].textContent.toLowerCase() === text){
            removedDiv.innerHTML = "<span class='removed'>" + items[i].textContent + "</span>";

            list.removeChild(items[i]);

            removedCount++;

            countDiv.innerHTML = "<span class='count'>(" + removedCount + ") item removed</span>";

            updateColors();

            break;
        }
    }
    input.value="";
}