export function removeClass(className) {
  return this.each(function(el) {
    el.classList.remove(className);
  });
}