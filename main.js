import {knightMoves} from "./knightMoves.js";

let results = knightMoves([3, 3], [4, 3]);

console.log(`The shortest path is in ${results[0].length - 1} moves. Here is your path/s: `);
console.log(results);