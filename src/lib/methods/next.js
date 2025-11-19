import { DOM } from "../dom.js";

export function next() {
  var next = this.elements.map(function(el) {
    return el.nextElementSibling;
  }).filter(Boolean);
  return DOM(next);
}