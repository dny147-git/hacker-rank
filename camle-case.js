function camelcase(s) {
  // Write your code here
  const isUpper = /[A-Z]/;
  let count = 1;
  for (let char of s) {
    if (isUpper.test(char)) {
      count++;
    }
  }
  return count;
}
