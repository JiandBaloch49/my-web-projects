// 1. Deposite some MOney 
// 2. Determine number of lines to bet on 
// 3. Collect a bet Ammount
// 4. Spine the slot machine
// 5. Check if the user won 
// 6. give the user thier winings 
// 7. Play again or handle a situation like the user has no money left 

const prompt = require("prompt-sync")();

const ROWS = 3;
const COLS = 3;

const SYMBOL_COUNT = {
    A : 2,
    B : 3,
    C : 6,
    D : 8 
}

const SYMBOL_VALUES ={
    A : 5,
    B : 4,
    C : 3,
    D : 2 


}
// 1. Deposit

const deposit = () => {
    while(true){
const depositAmmount = prompt("Enter a deposit AMmount: ");
const numberDepositeAmmount = parseFloat(depositAmmount)

if(isNaN(numberDepositeAmmount) || numberDepositeAmmount <= 0 ){
    console.log("Invalid Deposite Ammount, Try Again.")
}else{
    return numberDepositeAmmount // this breaks the while loop , because while loop is infinte here as for the condition.

}
}
}
// 2.Number of lines
const getNumberOfLines = () =>{
    while(true){
        const lines = prompt("Enter The Number Of Lines to Bet on(1-3): ");
        const numberOfLines = parseFloat(lines)
        
        if(isNaN(numberOfLines) || numberOfLines <= 0 || numberOfLines > 3 ){
            console.log("Invalid Number Of lines, Try Again.")
        }else{
            return numberOfLines // this breaks the while loop , because while loop is infinte here as for the condition.
        
        }
        }
}

const getBet = (balance, Lines) => {
  while (true){
    const bet = prompt("Enter the  Bet per Line : ")
    const numberofBet = parseFloat(bet);

     if(isNaN(numberofBet) || numberofBet <= 0 || numberofBet > balance / Lines){
        console.log("Invalid Bet, Try Again.")
     }else{
        return numberofBet
     }
  }
}


const spin = () => {
    const symbols = [];
    for (const [symbol, count]  of Object.entries(SYMBOL_COUNT)){
       // we have to add symbols to in our symbols array 
       // for that we make another for 
       for(let i= 0; i < count; i++ ){
        symbols.push(symbol)
       }

    }   
    // we made an array now we randomly select symbols and putting them in our reels 
    // each of these array is going to show colum in reels 
    const reels = [];
    for(let i = 0; i < COLS; i++){
        reels.push([]);
        // now we should generate single and three symbols inside the reels
        //for that we use for loop 
        const reelSymbols = [...symbols];
        for(let j = 0 ; j < ROWS; j++) {
            //this is the method of finding the random index 
            //math.random here generates a random number its a floating point between 0 and 1 
            // then we multiply the random numbers with the length of reelSymbols what its means that means the maximum possible numbers that this expression is going to generate for us is gona be hover many symbols we have some maximum possible numbers     
            const randomIndex = Math.floor(Math.random() * reelSymbols.length);  
            const selectedSymbol =  reelSymbols[randomIndex] // the way we we access elements at a specefic index we do it by adding square brackets then putting the index into it.

            //it represents the current reel thats working on 
            reels[i].push(selectedSymbol);
            //we need to remove this element so it cant be selected again while we generate this reel
            reelSymbols.splice(randomIndex, 1)// 1 we used to remove 1 element 
        }
    }
    return reels;
}

const transpose = (reels) => {
     const rows = [];
     for(let i = 0 ; i < ROWS; i++){
        rows.push([]);
        for(let j = 0; j< COLS; j++){
            rows[i].push(reels[j][i])
        }
     }
     return rows
}

const printRows = (rows) => {
for (const row of rows) {
    let rowString = "";
    for(const [i, symbol] of row.entries()){
        rowString += symbol
        if(i != row.length -1 ){
            rowString += " | ";
        }
    }
    console.log(rowString)
}

}


const getWinnings = (rows, bet, Lines) =>{
let winings = 0 ;
for(let row =0 ; row < Lines ; row++){
    const symbols = rows[row];
    let  allSame = true;
    
    for(const symbol of symbols){
        if(symbol != symbols[0]){
            allSame = false;
            break;
        }
    }
    if(allSame){
        winings += bet * SYMBOL_VALUES[symbols[0]]
        
    }
}
return winings
};

const game = () => {
    let balance = deposit();
    
while (true){
    console.log("You have a balance of $"+balance)
const NumberOflines = getNumberOfLines();
const Bet = getBet(balance,NumberOflines);
balance -= Bet * NumberOflines;
const reels = spin();
const rows = transpose(reels);
printRows(rows)
const winings = getWinnings(rows, Bet, NumberOflines )
balance += winings
console.log("You won $" + winings.toString())
if(balance <= 0){
    console.log("You ran out of money!")
    break;
}

const playAgain = prompt("Do you want to play again (y/n) ?")
if(playAgain != "y") break;


}
}

game();