import { createElementFromConfig } from "./createElement.js";

export function fDom(config) {
  var configs = Array.isArray(config) ? config : [config];

  this.each(function(parentEl) {
    configs.forEach(function(cfg) {
      if (cfg.addElement) {
        var element = createElementFromConfig(cfg.addElement);
        parentEl.appendChild(element);
      }
    });
  });

  return this;
}