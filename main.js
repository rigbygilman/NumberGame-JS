// before i start this project, i am NOT that good at JS, so im sorry. P.S, thank you StackOverflow!
let rnd = Math.floor(Math.random() * 101), attemps = 0, guess=0;

console.log("Hello, and welcome to the nuber game (made by rigby)");

while (true) {
    if (attemps > 10) {
        console.log("you lost");
        break;
    }
    
    guess = prompt("Enter a number: ", "0");
    
    if (guess == rnd) {
        attemps++;
        console.log("you won in " + attemps + " attemps!");
        break;
    }
    else if (guess > rnd) {
        console.log("too high try again!");
        attemps++;
    }
    else if (guess < rnd) {
        console.log("too low try again!");
        attemps++;
    }
}
