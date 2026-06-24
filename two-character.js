function alternate(s) {
  // Write your code here
  const chars = [...new Set(s)];
  let maxLength = 0;
  for (let i = 0; i < chars.length; i++) {
    for (let j = 1; j < chars.length; j++) {
      const first = chars[i];
      const second = chars[j];
      const filtered = [...s].filter(
        (char) => char === first || char === second,
      );
      let isValid = true;
      for (let k = 0; k < filtered.length; k++) {
        if (filtered[k] === filtered[k + 1]) {
          isValid = false;
        }
      }
      if (isValid) {
        maxLength = Math.max(maxLength, filtered.length);
      }
    }
  }
  return maxLength;
}
console.log(alternate("beabeefeab"));
