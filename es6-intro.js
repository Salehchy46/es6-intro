const abdullah = 99; //It can not be reassigned

let count = 0; //It can be reassigned
count = 10;

const numbers = [33, 44, 55, 54, 34];
numbers[1] = 55; //Using array, the index number can be changed but full array can never be changed

numbers.push = [13, 44, 55, 76];

const students = {
  name: 'Kokil',
  class: 13
};

students = {name: 'moyna'} //value can not be changed with key, 

students.name = 'Moyna'; //Value can be changed only;