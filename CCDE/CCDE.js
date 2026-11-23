const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const geheimzahl = Math.floor(Math.random() * 100) + 1;

console.log("Zahlenratespiel");
console.log("Errate eine Zahl zwischen 1 und 100");

function raten() {
    rl.question("Dein Tipp: ", (eingabe) => {
        const tipp = parseInt(eingabe);

        if (tipp < geheimzahl) {
            console.log("Zu klein!");
            raten();
        } else if (tipp > geheimzahl) {
            console.log("Zu groß!");
            raten();
        } else {
            console.log("Richtig geraten!");
            rl.close();
        }
    });
}

raten();