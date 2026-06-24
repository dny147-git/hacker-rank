// function bigSorting(unsorted) {
//   // Write your code here
//   return unsorted
//     .map((item) => BigInt(item))
//     .sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
//     .map((item) => item.toString());
// }
// console.log(
//   bigSorting(["3", "3", "5", "1", "31415926535897932384626433832795"]),
// );

function introTutorial(V, arr) {
  // Write your code here
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === V) {
      return i;
    }
  }
}
console.log(introTutorial(4, [1, 4, 5, 6]));
