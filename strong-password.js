function minimumNumber(n, password) {
  // Return the minimum number of characters to make the password strong
  // const minLength = 6;
  // const isUpper = /[A-Z]/;
  // const isLower = /[a-z]/;
  // const isNumber = /[0-9]/;
  // const isSpecialCharacter = /[!@#$%^&*()\-+]/;
  // let count = 0;
  // let temp = 0;
  // if (n < minLength) {
  //   count = minLength - n;
  // }
  // if (!isUpper.test(password)) {
  //   temp++;
  // }
  // if (!isLower.test(password)) {
  //   temp++;
  // }
  // if (!isNumber.test(password)) {
  //   temp++;
  // }
  // if (!isSpecialCharacter.test(password)) {
  //   temp++;
  // }
  // return Math.max(count, temp);
  const minLength = 6;

  const checks = [/[A-Z]/, /[a-z]/, /[0-9]/, /[!@#$%^&*()\-+]/];

  const missingTypes = checks.filter((regex) => !regex.test(password)).length;
  return Math.max(minLength - n, missingTypes);
}
console.log(minimumNumber(7, "AUzs-nV"));
