export function html(content) {
  if (content === undefined) {
    var first = this.first();
    return first ? first.innerHTML : undefined;
  }
  return this.each(function(el) {
    el.innerHTML = content;
  });
}