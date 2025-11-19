export function trigger(event) {
  return this.each(function(el) {
    var evt = new Event(event, { bubbles: true });
    el.dispatchEvent(evt);
  });
}