const boxes = document.querySelectorAll('.box');
const player = document.querySelector('.player-info');
const newGameBtn = document.querySelector('.btn');

let currentPlayer;
let gameGrid;

let winningConditions = [
    [0,1,2], //0
    [3,4,5], //1
    [6,7,8], //2
    [0,3,6], //3
    [1,4,7], //4
    [2,5,8], //5
    [0,4,8], //6
    [2,4,6], //7
];

// lets create a function to initialise the game

function initGame() {
    currentPlayer = "X";
    gameGrid = ["","","","","","","","",""];
    // ui se hatane ke liye jb new game pr click krenge
    boxes.forEach((box,index) => {
        box.innerText = "";
         
        boxes[index].style.pointerEvents = "all";
        box.classList.remove("win");
    });

    newGameBtn.classList.remove("active");
    player.innerText = `Current Player - ${currentPlayer}`;
}

initGame();

function swapTurn(){
    if(currentPlayer === "X"){
        currentPlayer = "O";
    }
    else {
        currentPlayer = "X";
    }
    //UI update aslo
    player.innerText = `Current Player - ${currentPlayer}`;
}

function checkGameOver(){
    let answer = "";

    winningConditions.forEach((position) => {
        if( (gameGrid[position[0]] !== "" || gameGrid[position[1]] !== "" || gameGrid[position[2]] !== "" )
            && (gameGrid[position[0]] === gameGrid[position[1]]) && (gameGrid[position[1]] === gameGrid[position[2]])) {

                // check if winner is "X"
                if(gameGrid[position[0]] === "X"){
                    answer = "X";
                } else{
                    answer = "O"
                }

                
                    boxes[position[0]].classList.add("win");
                    boxes[position[1]].classList.add("win");
                    boxes[position[2]].classList.add("win");

                    boxes.forEach((box) =>{
                        box.style.pointerEvents = "none";
                    })
        }
    });

        if(answer !== ""){

            player.innerText = `Winner Player is - ${answer}`;
            newGameBtn.classList.add("active");
            // alert(" Hurray 🎉🥳🎊🎁 You Win"); // temporary

        }


        // tie condition 

        let fillCount = 0;
        gameGrid.forEach((box) => {
            if(box !== ""){
                fillCount++;
            }
        });

        if(fillCount === 9){
            player.innerText = "Game is Tie !";
            newGameBtn.classList.add("active");
        }


}

function handleClick(index){
    if(gameGrid[index] === ""){
        console.log('running');
        boxes[index].innerText = currentPlayer;
        gameGrid[index] = currentPlayer;
        boxes[index].style.pointerEvents = "none"; // used to remove cursor pointer on we clicked

        // swap krna hoga
        swapTurn();

        //check if wins or not
        checkGameOver();
    }
}

boxes.forEach((box,index) => {
    box.addEventListener("click", () => {
        handleClick(index);
    })
});

newGameBtn.addEventListener("click", initGame);
