// Guess game
alert("Welcome to My website!");
alert("Guess a number between 1 and 10.\n If your guess is correct, you win.\n If your guess is higher, you'll see Too high.\n If your guess is lower, you will see Too low.\n Only numbers are allowed.");
let guess = prompt("Guess a Number between 1 and 10!");
let secretNo = Math.floor(Math.random() * 10) + 1;
if (guess === null || guess.trim() === "") {
    document.write("<p style='text-align:center;'>please guess a number!</p>");
} else {
    let guess2 = +guess;
    if (isNaN(guess2)) {
        document.write("<p style=text-align:center;'>Your input is invalid!</p>");
    } else if (guess2 === secretNo) {
        document.write("<p style=text-align:center;'>You guessed it right, Congratulations!</p>");
    } else if (guess2 > secretNo) {
        document.write("<p style='text-align:center;'>Too high! The correct number was " + secretNo + ", and your input was " + guess2 + "!</p>");
    } else if (guess2 < secretNo) {
        document.write("<p style='text-align:center;'>Too low! The correct number was " + secretNo + ", and your input was " + guess2 + "!</p>");
    } else {
        document.write("<p style=text-align:center;'>Invalid input!</p>");
    }
}