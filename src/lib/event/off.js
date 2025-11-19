export function off(event, handler) {
  return this.each(function(el) {
    el.removeEventListener(event, handler);
  });
}