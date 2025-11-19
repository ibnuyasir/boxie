import { DOM } from "../dom.js";

export function prev() {
  var prev = this.elements.map(function(el) {
    return el.previousElementSibling;
  }).filter(Boolean);
  return DOM(prev);
}