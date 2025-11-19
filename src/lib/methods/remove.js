export function remove() {
  return this.each(function(el) {
    el.remove();
  });
}