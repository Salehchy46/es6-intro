const getEvenLengthNames = () => {
  const names = ['Hasib', 'Hasan', 'Jamil', 'Toha', 'Arif', 'Kamala'];
  const evenLengthNames = [];

  names.forEach(name => {
    if (name.length % 2 === 0) {
      evenLengthNames.push(name);
    }
  });

  return evenLengthNames;
};

console.log(getEvenLengthNames()); // Output: ["Hasan", "Toha", "Arif"]
 