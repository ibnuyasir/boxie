import { DOM } from "../dom.js";

export function find(selector) {
  var found = [];
  this.each(function(el) {
    var results = el.querySelectorAll(selector);
    found.push.apply(found, Array.from(results));
  });
  return DOM(found);
}