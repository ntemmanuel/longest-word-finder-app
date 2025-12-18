function findLongestWordLength(str) {
  // Split the string into an array of words using a space as a delimiter
  const words = str.split(' ');
  let maxLength = 0;

  for (let i = 0; i < words.length; i++) {
    // If the current word is longer than maxLength, update maxLength
    if (words[i].length > maxLength) {
      maxLength = words[i].length;
    }
  }

  return maxLength;
}

// Example usage:
console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog")); // Returns 6