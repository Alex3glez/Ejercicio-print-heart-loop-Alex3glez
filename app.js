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
/*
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
 */

/*
const printByLine = (ms) => {
    for (let index = 0; index < asciiHeart.length; index++) {
        setTimeout(() => {
            console.log(asciiHeart[index])
        }, timer);
    timer+=ms
    }

}

printByLine(200)
*/



/*   Con el For normal
const printByChart = (ms) => {
   for (let i=0; i<asciiHeart.length; i++){
    for (let index=0; index<asciiHeart[i].length; index++) {
        setTimeout(() => {
             process.stdout.write(asciiHeart[i][index])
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
 */  