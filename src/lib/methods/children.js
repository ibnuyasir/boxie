import { DOM } from "../dom.js";

export function children() {
  var children = [];
  this.each(function(el) {
    children.push.apply(children, Array.from(el.children));
  });
  return DOM(children);
}