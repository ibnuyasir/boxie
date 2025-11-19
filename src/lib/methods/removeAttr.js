export function removeAttr(name) {
  return this.each(function(el) {
    el.removeAttribute(name);
  });
}