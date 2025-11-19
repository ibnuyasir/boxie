import { DOM } from "../dom.js";

export function parent() {
  var parents = this.elements.map(function(el) {
    return el.parentElement;
  }).filter(Boolean);
  return DOM(parents);
}