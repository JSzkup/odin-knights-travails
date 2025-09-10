function knightMoves(start, end) {
  let queue = [[start]];

  while (queue.length > 0) {
    // get the first path from the queue
    const path = queue.shift();
    // get the last position from the path
    const pos = path[path.length - 1];

    // if the current positon is the end position, return the path
    if (pos[0] === end[0] && pos[1] === end[1]) {
      return path;
    }

    // generate all possible moves from the current position
    const moves = [];
    // 2 right, 1 up
    moves.push([pos[0] + 2, pos[1] + 1]);
    //   1 right, 2 up
    moves.push([pos[0] + 1, pos[1] + 2]);
    //   2 left, 1 down
    moves.push([pos[0] - 2, pos[1] - 1]);
    //   1 left, 2 down
    moves.push([pos[0] - 1, pos[1] - 2]);
    //   2 left, 1 up
    moves.push([pos[0] - 2, pos[1] + 1]);
    //   1 left, 2 up
    moves.push([pos[0] - 1, pos[1] + 2]);
    //   2 right, 1 down
    moves.push([pos[0] + 2, pos[1] - 1]);
    //   1 right, 2 down
    moves.push([pos[0] + 1, pos[1] - 2]);

    // filter out moves that are off the board and add valid moves to the queue
    for (const move of moves) {
      if (move[0] >= 0 && move[0] <= 7 && move[1] >= 0 && move[1] <= 7) {
        queue.push([...path, move]);
      }
    }
  }

  return null;
}

const output = knightMoves([3, 3], [4, 3]);
console.log(output);
//     [3,3] [4,5] [2,4] [4,3]

const output2 = knightMoves([3, 3], [0, 0]);
console.log(output2);

const output3 = knightMoves([0, 0], [7, 7]);
console.log(output3);
//     [3,3] [4,5] [6,6] [7,4] [5,5] [7,6] [6,7] [7,7]
