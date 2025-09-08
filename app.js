const asciiHeart = [
    "⣠⣤⣶⣶⣦⣄⡀  ⠀⢀⣤⣴⣶⣶⣤⣀",
    "⣼⣿⣿⣿⣿⣿⣿⣷⣤⣾⣿⣿⣿⣿⣿⣿⣧",
    "⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿",
    "⠹⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠏",
    " ⠙⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠋ ",
    "   ⠙⢿⣿⣿⣿⣿⣿⣿⣿⡿⠛⠁⠀",
    "     ⠉⢿⣿⣿⣿⠟⠋⠀",
    "⠀      ⠙⠻⠁"
]

let timer=0

const printByChart = (ms) => {
   for (let linea of asciiHeart){
    for (let index of linea) {
        setTimeout(() => {
             process.stdout.write(index)
        }, timer);
        timer+=ms
        
    }

    setTimeout(() => {
        process.stdout.write("\n");
    }, timer);
     timer+=ms
   }

}
printByChart(100)

/*const printByLine = (ms) => {
    for (let index = 0; index < asciiHeart.length; index++) {
        setTimeout(() => {
            console.log(asciiHeart[index])
        }, ms*index);

    }

}

printByLine(200)
*/