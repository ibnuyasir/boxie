export function text(content) {
  if (content === undefined) {
    var first = this.first();
    return first ? first.textContent : undefined;
  }
  return this.each(function(el) {
    el.textContent = content;
  });
}