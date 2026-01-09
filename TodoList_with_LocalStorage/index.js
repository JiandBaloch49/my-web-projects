
let items = []; // what if we store something in this array how we show them on the screen Dynamically it can be one or more then one ? 

// we need to add items  in the div  for that we access the div 
const itemsDiv = document.getElementById("Items")
const input = document.getElementById("itemInput")
const storageKey= "items";
// we need to figure out how to display an item on the screen 
// once we know how to display an item then it will be easier for us to understand loading rendring adding removing etc



// we also need to render items on the screen we write function for this that can we do this 

function renderItems () {
    itemsDiv.innerHTML = null; // what we are doing ? we are removing everything that is present inside the div. before 



    // after removing we have a fresh state 
    // now we can start adding our items 
    

    // now what we do we loop over all of the items these are 5 or 500 
    // then we put them inside the div 

    // we use the for loop when we that for how many times we iterate( we kanow the number of iterations )
    //and we use while when we dont know the number of iteration 
    //in this case we know the number of iterations 
    for(const [idx, item] of Object.entries(items))//now what this for loop does ? it take all the items and give us pairings and these pairings look alike(0, "item1"),(1, "item2") what it means the idx(index) gonna be equal to the corresponding with the item which will be store in the item variable 
    // when we use object.entries and pass it a variable it allows us to iterate both the  index and  items at the same time there are also other ways to do this 
    {
        const container= document.createElement("div")
        container.style.marginBottom= "10px";

        const text = document.createElement("p")
        text.textContent = item;
        text.style.display= "inline"
        text.style.marginRight= "10px"

        const button = document.createElement("button");
        button.textContent = "Delete";
        // adding onclick function to button 
        // now what the problem is here when the javascript call the function it deltes any item that we dont want so what we have to do we have to wrapt remveitem function in a function to call it 
        button.onclick = () => removeItem(idx)
        // what we do take the button take the text and add them into the div
        container.appendChild(text)
        container.appendChild(button)
        //now were adding this container into the items div 
        itemsDiv.appendChild(container)

    }
} 



// we also need to load items  so we write function for this that how can we load items 
function loadItems (){
     const oldItems = localStorage.getItem(storageKey)
     //parse read the oldItems and convert them into a javascript object
     //in this case the javascript object is an array 
     if(oldItems) items = JSON.parse(oldItems)
        renderItems()
}



//we have to save the items

function saveItems (){
    const stringItems = JSON.stringify(items);
    localStorage.setItem(storageKey, stringItems)
}

// we also remove and add items we also have to tackle this 

function addItem(){
    const value = input.value;
    if(!value){
        alert("You can add an empty String")
        return
    }
    items.push(value)
    renderItems()
    input.value = ""
    saveItems()
}
 // and 
 function removeItem(idx){
    //splice removes a element at a specific element 
    items.splice(idx, 1)
renderItems()
saveItems();
 }
//domContentLoaded means it loaded all of the html contents on the screen
//as soon as it does that then we Call the loadItems function 
 document.addEventListener("DOMContentLoaded", loadItems)
  
