const capitalizeWords = (str) => str.replace(/\b\w/g, char => char.toUpperCase());
console.log(capitalizeWords("hello world")); // "Hello World"
