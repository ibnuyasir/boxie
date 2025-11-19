export function each(callback) {
  this.elements.forEach(function(element, index) {
    callback.call(element, element, index);
  });
  return this;
}