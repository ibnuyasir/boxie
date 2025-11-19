export function show() {
  return this.each(function(el) {
    el.style.display = "";
  });
}