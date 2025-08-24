const additionOfArrays = () => {
  const rollNumbers = [94, 65, 65, 76, 77, 88]
  const postNumbers = [55, 566, 434, 665, 44, 33]

  const addition = [...rollNumbers, ...postNumbers]
  return Math.max(...addition);
}

console.log(additionOfArrays());


const numbers = [1, 2, 3];
const doubled = numbers.map(num => num * 2);
console.log(doubled);