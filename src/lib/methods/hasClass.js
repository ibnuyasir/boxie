export function hasClass(className) {
  var first = this.first();
  return first ? first.classList.contains(className) : false;
}