export function attr(name, value) {
  if (value === undefined) {
    var first = this.first();
    return first ? first.getAttribute(name) : undefined;
  }
  return this.each(function(el) {
    el.setAttribute(name, value);
  });
}