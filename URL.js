const getUrlParams = (url) => {
  const params = new URLSearchParams(new URL(url).search);
  return Object.fromEntries(params.entries());
};
console.log(getUrlParams("https://example.com?name=John&age=30")); // {name: "John", age: "30"}
