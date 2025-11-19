import { isString, isElement, isNodeList } from "../utils/helpers.js";
import { each } from "./methods/each.js";
import { get } from "./methods/get.js";
import { first } from "./methods/first.js";
import { last } from "./methods/last.js";
import { addClass } from "./methods/addClass.js";
import { removeClass } from "./methods/removeClass.js";
import { toggleClass } from "./methods/toggleClass.js";
import { hasClass } from "./methods/hasClass.js";
import { attr } from "./methods/attr.js";
import { removeAttr } from "./methods/removeAttr.js";
import { removeChildren } from "./methods/removeChildren.js";
import { css } from "./methods/css.js";
import { html } from "./methods/html.js";
import { text } from "./methods/text.js";
import { val } from "./methods/val.js";
import { append } from "./methods/append.js";
import { prepend } from "./methods/prepend.js";
import { remove } from "./methods/remove.js";
import { show } from "./methods/show.js";
import { hide } from "./methods/hide.js";
import { on } from "./event/on.js";
import { off } from "./event/off.js";
import { trigger } from "./event/trigger.js";
import { find } from "./methods/find.js";
import { parent } from "./methods/parent.js";
import { children } from "./methods/children.js";
import { siblings } from "./methods/siblings.js";
import { next } from "./methods/next.js";
import { prev } from "./methods/prev.js";
import { fDom } from "./methods/fDom.js";

function createDOM(selector) {
  var elements = [];

  if (isString(selector)) {
    elements = Array.from(document.querySelectorAll(selector));
  } else if (isElement(selector)) {
    elements = [selector];
  } else if (isNodeList(selector)) {
    elements = Array.from(selector);
  } else if (selector && selector._isDOM) {
    elements = selector.elements;
  } else if (Array.isArray(selector)) {
    elements = selector;
  }

  var api = {
    elements: elements,
    length: elements.length,
    _isDOM: true,
    each: each,
    get: get,
    first: first,
    last: last,
    addClass: addClass,
    removeClass: removeClass,
    toggleClass: toggleClass,
    hasClass: hasClass,
    attr: attr,
    removeAttr: removeAttr,
    removeChildren: removeChildren,
    css: css,
    html: html,
    text: text,
    val: val,
    append: append,
    prepend: prepend,
    remove: remove,
    show: show,
    hide: hide,
    on: on,
    off: off,
    trigger: trigger,
    find: find,
    parent: parent,
    children: children,
    siblings: siblings,
    next: next,
    prev: prev,
    fDom: fDom
  };

  return api;
}

export function DOM(selector) {
  return createDOM(selector);
}

export function set(selector) {
  return createDOM(selector);
}

export function ready(callback) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback);
  } else {
    callback();
  }
}