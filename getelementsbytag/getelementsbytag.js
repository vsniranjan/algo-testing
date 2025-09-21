function getElementsbyTag(root, tagName) {
  if (!root) return [];
  if (!tagName) return [root];

  resultArr = [];

  if (root.tagName.toLowerCase() === tagName.toLowerCase()) {
    resultArr.push(root);
  }

  if (root.hasChildNodes()) {
    for (let child of root.children) {
      resultArr = resultArr.concat(getElementsbyTag(child, tagName));
    }
  }

  return resultArr;
}

module.exports = getElementsbyTag;
