import { DOM } from "../dom.js";

export function siblings() {
  var siblings = [];
  this.each(function(el) {
    var parent = el.parentElement;
    if (parent) {
      var sibs = Array.from(parent.children).filter(function(child) {
        return child !== el;
      });
      siblings.push.apply(siblings, sibs);
    }
  });
  return DOM(siblings);
}