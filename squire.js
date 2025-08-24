const calculateAverageSquare = () => {
  const numbers = [1, 4, 98, 78, 56, 43, 9, 89, 13, 8];
  
  // Square each number, then calculate the sum of squares
  const sumOfSquares = numbers.reduce((acc, number) => {
    const square = Math.pow(number, 2);
    return acc + square;
  }, 0);
  
  // Calculate the average of the sum of squares
  const average = sumOfSquares / numbers.length;
  
  return average;
}

console.log(calculateAverageSquare());