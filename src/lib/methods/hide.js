export function hide() {
  return this.each(function(el) {
    el.style.display = "none";
  });
}
