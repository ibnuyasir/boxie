import { isString, isElement } from "../../utils/helpers.js";

export function prepend(content) {
  return this.each(function(el) {
    if (isString(content)) {
      el.insertAdjacentHTML("afterbegin", content);
    } else if (isElement(content)) {
      el.insertBefore(content, el.firstChild);
    }
  });
}