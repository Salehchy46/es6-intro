function add(num1, num2 = 0) {
  const result = num1 + num2;
  return result;
}

const sum = add(5, 6); //You can never use single parameter value after using double parameter;

const sums = add(5); //after setting default value, if you call only one parameter value, it will take the default value 0, that you declared before;

//default is the normal function that is provided according to javascript

function numbers (results = []){ //if one want to call an empty default array, one can use [];

}

function person (human = {}){//default object value {}

}
