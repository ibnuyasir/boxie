export function val(value) {
  if (value === undefined) {
    var first = this.first();
    return first ? first.value : undefined;
  }
  return this.each(function(el) {
    el.value = value;
  });
}