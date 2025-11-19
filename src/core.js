import { set, DOM, ready } from "../src/lib/dom.js";
import ajax from "../src/lib/ajax.js";
import * as helpers from "../src/utils/helpers.js";
import { wrap, ajaxWrapper, domWrapper, utilWrapper } from "./wrapper.js";
import { compatibility, featureDetection } from "./utils/browsers.js";

let Boxie = (function () {
  function Boxie(selector) {
    return new Boxie.fn.init(selector);
  }
  Boxie.version = "1.0.0";
  Boxie.ajax = ajax;
  Boxie.DOM = DOM;
  Boxie.helpers = helpers;
  Boxie.ready = ready;

  Boxie.select = selector => set(selector);
  Boxie.request = options => ajax.request(options);
  Boxie.get = (url, opt) => ajax.get(url, opt);
  Boxie.post = (url, data, opt) => ajax.post(url, data, opt);
  
  Boxie.wrap = wrap;
  Boxie.ajaxWrapper = ajaxWrapper;
  Boxie.domWrapper = domWrapper;
  Boxie.utilWrapper = utilWrapper;
  
  Boxie.compatibility = compatibility;
  Boxie.featureDetection = featureDetection;


  Boxie.extend = function (obj) {
    (typeof obj === "object" && obj !== null) ?? Object.keys(obj).forEach(k => { Boxie[k] = obj[k]; });
    return Boxie;
  };
  Boxie.fn = Boxie.prototype = {
    constructor: Boxie,
    init(selector) {
      if (typeof selector === "function") {
        ready(selector);
        this.length = 0;
        return this;
      }
      // if null/undefined -> empty instance
      if (selector == null) {
        this.length = 0;
        return this;
      }
      var nodes = set(selector);
      let arr = [];
      switch (true) {
        case nodes instanceof DOM:
          arr = nodes.elements;
          break;
        case Array.isArray(nodes):
          arr = nodes;
          break;
        default:
          arr = [nodes];
      }
      Array.prototype.splice.call(this, 0, this.length, ...arr);
      this.length = arr.length;
      this.DOM = DOM;
      return this;
    },
    select(selector) { return set(selector); },
    request(options) { return ajax.request(options); },
    get(url, opt) { return ajax.get(url, opt); },
    post(url, data, opt) { return ajax.post(url, data, opt); },
    onReady(cb) { return ready(cb); },
    wrap() { wrap(this.elements || this); }
  };
  Boxie.fn.init.prototype = Boxie.fn;
  Boxie.fn.extend = function (obj) {
    if (typeof obj === "object" && obj !== null) {
      Object.keys(obj).forEach(k => { Boxie.fn[k] = obj[k]; });
    }
    return Boxie.fn;
  };

  var $b = Boxie;

  if (typeof window !== "undefined") {
    window.Boxie = Boxie;
    window.$b = $b;
  }
  return Boxie;
})();
export default Boxie;