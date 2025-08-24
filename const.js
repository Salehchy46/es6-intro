const a = 90;
const b = 50;

const result = "The sum of " + a + " and " + b + " is " + (a + b); 
//" " or ' ' is looking weird, it can be hard and takes time. 
//error possibility 99.99%
//

const math = `The sum of ${a} & ${b} is ${a + b}`

//backTick `` is more usefull and powerfull
//easy to use and takes less time

console.log(result, math);


// \n refers to line break in javascript programming 
// usually single or double quotation can not cover several lines 
// but `` can cover multiple lines in a variable