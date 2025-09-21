function anagram(str1, str2) {
  let arr1 = str1.split("");
  let arr2 = str2.split("");

  if (arr1.length == arr2.length) {
    const newArr = arr2.filter((letter) => {
      if (arr1.includes(letter)) {
        arr1.splice(arr1.indexOf(letter), 1);
        return false;
      }

      return true;
    });

    return newArr.length === 0;
  }

  return false;
}

module.exports = anagram;
