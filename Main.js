const Card1 = document.getElementById("Card1");
const Card2 = document.getElementById("Card2");
const DealerCard1 = document.getElementById("DealerCard1");
const DealerCard2 = document.getElementById("DealerCard2");
const Stand = document.getElementById("Stand");
const YouWon = document.getElementById("YouWon");
const YouLost = document.getElementById("YouLost");
const SwapLeftText = document.getElementById("SwapLeftValue")

let GameOn = false
let SwapLeftValue = 3;
let DelearTurn = false;
let firstCardValue = null;
let secondCardValue = null;
let DealerCard1Value = null;
let DealerCard2Value = null;
let FinalDealerCards = null;
let FinalPlayerCards = null;

function StartUp() {
    Card1.style.visibility = "hidden";
    Card2.style.visibility = "hidden";
    DealerCard1.style.visibility = "hidden";
    DealerCard2.style.visibility = "hidden";
    Stand.style.visibility = "hidden";
    GameOn = false;
    DelearTurn = false;
    YouLost.style.visibility = "hidden";
    YouWon.style.visibility = "hidden";
    FinalDealerCards = null;
    FinalPlayerCards = null;
    SwapLeftValue = 3;
    SwapLeftText.textContent = SwapLeftValue;
}
StartUp();

let cards = [1,2,3,4,5,6,7,8,9,10]

function GetCardValue(array) {
    if (array.length < 2) return [];
     firstCardValue = Math.floor(Math.random() * array.length);
     secondCardValue = Math.floor(Math.random() * array.length);
     DealerCard1Value = Math.floor(Math.random() * array.length);
     DealerCard2Value = Math.floor(Math.random() * array.length);
}

function NewGame() {
    Card1.style.visibility = "visible";
    Card2.style.visibility = "visible";
    DealerCard1.style.visibility = "visible";
    Stand.style.visibility = "visible";
    DelearTurn = false;
    if (GameOn == false) {
        GameOn = true;
        GetCardValue(cards);
        Card1.textContent = firstCardValue;
        Card2.textContent = secondCardValue;
        DealerCard1.textContent = DealerCard1Value;
    }
    else {
        console.log("You are already playing")
    }
}

function SwapCard1(array) {
    if (SwapLeftValue >= 1 && DelearTurn == false) {
        SwapLeftValue -= 1;
        firstCardValue = Math.floor(Math.random() * array.length);
        Card1.textContent = firstCardValue;
        SwapLeftText.textContent = SwapLeftValue
    }
    else {
        console.log("Dealers turn or not enough Swaps left")
    }
}

function SwapCard2(array) {
    if (SwapLeftValue >= 1) {
        secondCardValue = Math.floor(Math.random() * array.length);
        Card2.textContent = secondCardValue;
        SwapLeftText.textContent = SwapLeftValue
    }
}

function StandDealerTurn() {
    DealerCard2.textContent = DealerCard2Value;
    DealerCard2.style.visibility = "visible";
    DelearTurn = true;
    FinalDealerCards = DealerCard1Value + DealerCard2Value;
    FinalPlayerCards = firstCardValue + secondCardValue;
    setTimeout(() => {
        StartUp()
    }, 500); 
    if ((FinalDealerCards > FinalPlayerCards) || (FinalDealerCards == 21)) {
        console.log("You've lost");
        YouLost.style.visibility = "visible";
    }
    else if (FinalDealerCards == FinalPlayerCards){
        console.log("Draw")
    }
    else {
        YouWon.style.visibility = "visible";
    }
}