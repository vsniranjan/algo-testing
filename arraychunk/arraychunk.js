function chunk(arr, size) {
  let outArr = [];
  while (arr.length > 0) {
    const elArr = arr.splice(0, size);
    outArr.push(elArr);
  }
  return outArr;
}

module.exports = chunk;
