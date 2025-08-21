//nested if else 

// develop a game

let winningNumber = "17"
let guess = +prompt("Guess the number")

if(guess === winningNumber)
{
    console.log("Your guess is right!!!")
}
else
{
    if(guess<winningNumber)
    {
        console.log("Your guess is too low")
    }
    else
    {
        console.log("Your guess is too high")
    }
}