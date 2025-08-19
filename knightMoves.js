export {knightMoves};

const posibleMovesArray = [[1, 2], [-1, 2], [1, -2], [-1, -2], [2, 1], [-2, 1], [2, -1], [-2, -1]];
const dimensions = [8, 8];

function knightMoves(startSquare, targetSquare) {
    let matrix = createMatrix();

    let results = [], path = [];

    let state = { maxSteps: Number.MAX_SAFE_INTEGER };

    path.push(startSquare);

    getShortestMoves(startSquare, matrix, targetSquare, path, results, state);

    return results;
}

function getShortestMoves(position, movesMatrix, targetSquare, path, results, state) {
    if(path.length <= state.maxSteps) {
        for(let i = 0 ; i < posibleMovesArray.length ; i++) {
            if(isMovePosible(position, posibleMovesArray[i])) {
                let newPosition = [position[0] + posibleMovesArray[i][0], position[1] + posibleMovesArray[i][1]];

                if(!movesMatrix[newPosition[0]][newPosition[1]]) {
                    movesMatrix[newPosition[0]][newPosition[1]] = true;
                    path.push(newPosition);

                    if (newPosition[0] !== targetSquare[0] || newPosition[1] !== targetSquare[1]) {
                        getShortestMoves(newPosition, movesMatrix, targetSquare, path, results, state);
                    }

                    if (newPosition[0] === targetSquare[0] && newPosition[1] === targetSquare[1]) {
                        if(path.length === state.maxSteps) {
                            results.push([...path]);
                        } else {
                            results.length = 0;
                            results.push([...path]);
                            state.maxSteps = path.length;
                        }

                    }

                    path.pop();
                    movesMatrix[newPosition[0]][newPosition[1]] = false;
                }
            }
        }
    }
}

function createMatrix() {
    let matrix = [];

    for(let i = 0 ; i < dimensions[0] ; i++) {
        let line = [];
        for(let j = 0 ; j < dimensions[1] ; j++) {
            line.push(false);
        }
        matrix.push(line);
    }

    return matrix;
}

function copyMatrix(matrix) {
    let copiedMatrix = [];

    for(let i = 0 ; i < dimensions[0] ; i++) {
        let line = matrix[i].map((x) => x);
        copiedMatrix.push(line);
    }

    return copiedMatrix;
}

function isMovePosible(position, targetMove) {
    return ((position[0] + targetMove[0]) < dimensions[0] && (position[0] + targetMove[0]) >= 0) && 
            ((position[1] + targetMove[1]) < dimensions[1] && (position[1] + targetMove[1]) >= 0) ?
            true : false;
}