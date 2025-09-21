function palindrome(string) {
  const stringArr = string.split("");

  if (stringArr.includes(" ")) return false;
  else {
    reverseString = string.split("").reverse().join("");
    return string === reverseString;
  }
}

module.exports = palindrome;
