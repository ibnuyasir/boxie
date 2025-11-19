import { isString, isElement } from "../../utils/helpers.js";

export function append(content) {
  return this.each(function(el) {
    if (isString(content)) {
      el.insertAdjacentHTML("beforeend", content);
    } else if (isElement(content)) {
      el.appendChild(content);
    }
  });
}