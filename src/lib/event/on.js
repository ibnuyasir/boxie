import { isFunction } from "../../utils/helpers";

export function on(event, selector, handler) {
  if (isFunction(selector)) {
    handler = selector;
    selector = null;
  }

  return this.each(function(el) {
    if (selector) {
      el.addEventListener(event, function(e) {
        var target = e.target.closest(selector);
        if (target && el.contains(target)) {
          handler.call(target, e);
        }
      });
    } else {
      el.addEventListener(event, handler);
    }
  });
}