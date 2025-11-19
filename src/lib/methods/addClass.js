export function addClass(className) {
  return this.each(function(el) {
    el.classList.add(className);
  });
}