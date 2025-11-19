import { camelCase } from "../../utils/helpers.js";

export function css(prop, value) {
  if (value === undefined) {
    if (typeof prop === "object") {
      return this.each(function(el) {
        Object.keys(prop).forEach(function(key) {
          el.style[camelCase(key)] = prop[key];
        });
      });
    }
    var first = this.first();
    return first ? getComputedStyle(first)[camelCase(prop)] : undefined;
  }
  return this.each(function(el) {
    el.style[camelCase(prop)] = value;
  });
}