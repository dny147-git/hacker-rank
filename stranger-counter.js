function strangeCounter(t) {
  // Write your code here

  let initValue = 3;
  let cycleEndTime = 3;
  while (t > cycleEndTime) {
    initValue *= 2;
    cycleEndTime = cycleEndTime + initValue;
  }
  return cycleEndTime - t + 1;
}
console.log(strangeCounter(22));
