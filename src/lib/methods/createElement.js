import { isString, isFunction, camelCase } from "../../utils/helpers.js";

export function createElementFromConfig(config) {
  var element = document.createElement(config.tag || "div");

  if (config.class) {
    var classes = isString(config.class) ? config.class.split(" ") : config.class;
    if (Array.isArray(classes)) {
      classes.forEach(function(cls) {
        if (cls) {
          element.classList.add(cls.trim());
        }
      });
    } else {
      element.classList.add(classes);
    }
  }

  if (config.id) {
    element.id = config.id;
  }

  if (config.text) {
    element.textContent = config.text;
  }

  if (config.html) {
    element.innerHTML = config.html;
  }

  if (config.attributes) {
    Object.keys(config.attributes).forEach(function(attr) {
      element.setAttribute(attr, config.attributes[attr]);
    });
  }

  if (config.css) {
    Object.keys(config.css).forEach(function(prop) {
      element.style[camelCase(prop)] = config.css[prop];
    });
  }

  if (config.events) {
    Object.keys(config.events).forEach(function(eventName) {
      var handler = config.events[eventName];
      if (isFunction(handler)) {
        element.addEventListener(eventName, handler);
      }
    });
  }

  if (config.addChildren && Array.isArray(config.addChildren)) {
    config.addChildren.forEach(function(childConfig) {
      var childElement = createElementFromConfig(childConfig);
      element.appendChild(childElement);
    });
  }

  return element;
}