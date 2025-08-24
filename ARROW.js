const arrow1 = (para1, para2, para3) => para1 * para2 * para3;
  // {
//   const one = 6;
//   const two = 5;
//   const three = 4;
//   const result = one * two * three;
//   return result;
// }

// console.log(result);

console.log(arrow1(1, 2, 3))

const identity = `I am a web developer.
I love to code.
I love to eat biriyani`;

console.log(identity);

const arrow2 = (num1 = 0, num2 = 5) => {
  let result = num1 * num2;
  return result;
}

console.log(arrow2(4));