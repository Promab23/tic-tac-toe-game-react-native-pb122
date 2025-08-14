import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  SafeAreaView,
  StatusBar,
}
 from 'react-native';

const winningCombinations = [
  [0, 1, 2], // Across the top
  [3, 4, 5], // Across the middle
  [6, 7, 8], // Across the bottom
  [0, 3, 6], // Down the left
  [1, 4, 7], // Down the middle
  [2, 5, 8], // Down the right
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6], // Diagonal top-right to bottom-left
];

function calculateWinner(squares) {
  for (let i = 0; i < winningCombinations.length; i++) {
    const [a, b, c] = winningCombinations[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

const Square = ({ value, onPress }) => {
  return (
    <Pressable style={styles.square} onPress={onPress}>
      <Text style={styles.squareText}>{value}</Text>
    </Pressable>
  );
};

const App = () => {
  // `board` holds the state of the 9 squares.
  const [board, setBoard] = useState(Array(9).fill(null));
  // `isXNext` tracks whose turn it is.
  const [isXNext, setIsXNext] = useState(true);

  // Handle a press on a square.
  const handlePress = (index) => {
    // If there's a winner or the square is already filled, do nothing.
    if (calculateWinner(board) || board[index]) {
      return;
    }

    // Create a new board array with the updated move.
    const newBoard = board.slice();
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  // Check for a winner.
  const winner = calculateWinner(board);
  // Check if the game is a draw.
  const isDraw = !winner && board.every((square) => square !== null);

  // Determine the status text to display to the user.
  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = 'Draw!';
  } else {
    status = `Next player: ${isXNext ? 'X' : 'O'}`;
  }

  // Reset the game to its initial state.
  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>Tic Tac Toe</Text>
      <Text style={styles.status}>{status}</Text>
      <View style={styles.board}>
        <View style={styles.row}>
          <Square value={board[0]} onPress={() => handlePress(0)} />
          <Square value={board[1]} onPress={() => handlePress(1)} />
          <Square value={board[2]} onPress={() => handlePress(2)} />
        </View>
        <View style={styles.row}>
          <Square value={board[3]} onPress={() => handlePress(3)} />
          <Square value={board[4]} onPress={() => handlePress(4)} />
          <Square value={board[5]} onPress={() => handlePress(5)} />
        </View>
        <View style={styles.row}>
          <Square value={board[6]} onPress={() => handlePress(6)} />
          <Square value={board[7]} onPress={() => handlePress(7)} />
          <Square value={board[8]} onPress={() => handlePress(8)} />
        </View>
      </View>
      {(winner || isDraw) && (
        <Pressable style={styles.resetButton} onPress={resetGame}>
          <Text style={styles.resetButtonText}>Play Again</Text>
        </Pressable>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#282c34',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50,
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#61dafb',
    marginBottom: 20,
  },
  status: {
    fontSize: 24,
    color: 'white',
    marginBottom: 20,
  },
  board: {
    borderWidth: 5,
    borderColor: '#61dafb',
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  row: {
    flexDirection: 'row',
  },
  square: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3c424a',
    borderWidth: 2,
    borderColor: '#61dafb',
  },
  squareText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: 'white',
  },
  resetButton: {
    marginTop: 30,
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 25,
    backgroundColor: '#61dafb',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  resetButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#282c34',
  },
});

export default App;
