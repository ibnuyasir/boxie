export function toggleClass(className) {
  return this.each(function(el) {
    el.classList.toggle(className);
  });
}