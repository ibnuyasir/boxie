import { isString, isFunction, isObject, isArray, isElement, isNodeList } from "./utils/helpers.js";
import { DOM, set } from "./lib/dom.js";
import ajax from "./lib/ajax.js";

export var createWrapper = function(target) {
  var _target = target;
  var _type = detectType(target);
  
  function detectType(target) {
    if (target === null || target === undefined) return "null";
    if (isString(target)) return "string";
    if (isFunction(target)) return "function";
    if (isElement(target)) return "element";
    if (isNodeList(target)) return "nodelist";
    if (isArray(target)) return "array";
    if (isObject(target)) return "object";
    return typeof target;
  }
  
  return {
    unwrap: function() {
      return _target;
    },
    
    getType: function() {
      return _type;
    },
    
    toDOM: function() {
      if (_type === "element" || _type === "nodelist") {
        return new DOM(_target);
      }
      if (_type === "string") {
        return set(_target);
      }
      return null;
    },
    
    apply: function(method) {
      var args = Array.prototype.slice.call(arguments, 1);
      if (_target && isFunction(_target[method])) {
        return _target[method].apply(_target, args);
      }
      throw new Error("Method " + method + " not found on target");
    },
    
    chain: function(operation) {
      var args = Array.prototype.slice.call(arguments, 1);
      
      if (_type === "element" || _type === "nodelist" || _type === "string") {
        var dom = this.toDOM();
        if (dom && isFunction(dom[operation])) {
          var result = dom[operation].apply(dom, args);
          if (result instanceof DOM) {
            return createWrapper(result.elements);
          }
          return createWrapper(result);
        }
      }
      
      if (_target && isFunction(_target[operation])) {
        var result = _target[operation].apply(_target, args);
        return createWrapper(result);
      }
      
      throw new Error("Operation " + operation + " not available for " + _type);
    },
    
    get: function(property) {
      if (_target === null || _target === undefined) return undefined;
      
      if (property === undefined) {
        return _target;
      }
      
      if (_target[property] !== undefined) {
        return _target[property];
      }
      
      return undefined;
    },
    
    set: function(property, value) {
      if (_target === null || _target === undefined) return this;
      
      if (arguments.length === 1) {
        _target = property;
        _type = detectType(property);
      } else {
        if (isObject(_target) || isArray(_target)) {
          _target[property] = value;
        }
      }
      
      return this;
    },
    
    toString: function() {
      if (_target === null) return "null";
      if (_target === undefined) return "undefined";
      return _target.toString();
    },
    
    toJSON: function() {
      if (_target === null) return null;
      if (_target === undefined) return undefined;
      
      try {
        return JSON.parse(JSON.stringify(_target));
      } catch (e) {
        return _target.toString();
      }
    },
    
    is: function(condition) {
      if (isFunction(condition)) {
        return condition(_target);
      }
      
      switch (condition) {
        case "empty":
          return _target === null || _target === undefined || 
                 (isString(_target) && _target.length === 0) ||
                 (isArray(_target) && _target.length === 0) ||
                 (isObject(_target) && Object.keys(_target).length === 0);
        case "string":
          return _type === "string";
        case "function":
          return _type === "function";
        case "object":
          return _type === "object";
        case "array":
          return _type === "array";
        case "element":
          return _type === "element";
        case "nodelist":
          return _type === "nodelist";
        default:
          return false;
      }
    }
  };
};

export var wrap = function(target) {
  return createWrapper(target);
};

// AjaxWrapper factory function
export var createAjaxWrapper = function() {
  var _ajax = ajax;
  
  return {
    get: function(url, options) {
      options = options || {};
      return _ajax.get(url, options);
    },
    
    post: function(url, data, options) {
      options = options || {};
      return _ajax.post(url, data, options);
    },
    
    request: function(options) {
      return _ajax.request(options);
    },
    
    configure: function(defaults) {
      if (_ajax.defaults) {
        var key;
        for (key in defaults) {
          if (defaults.hasOwnProperty(key)) {
            _ajax.defaults[key] = defaults[key];
          }
        }
      }
    }
  };
};

// DomWrapper factory function
export var createDomWrapper = function() {
  var _dom = DOM;
  
  return {
    select: function(selector) {
      return createWrapper(set(selector));
    },
    
    create: function(tag, attributes) {
      attributes = attributes || {};
      var element = document.createElement(tag);
      var key;
      for (key in attributes) {
        if (attributes.hasOwnProperty(key)) {
          element.setAttribute(key, attributes[key]);
        }
      }
      return createWrapper(element);
    },
    
    fromHTML: function(html) {
      var template = document.createElement("template");
      template.innerHTML = html.trim();
      return createWrapper(template.content.firstChild);
    }
  };
};

// UtilWrapper factory function
export var createUtilWrapper = function() {
  
  function cloneDeep(obj) {
    if (obj === null || typeof obj !== "object") return obj;
    if (obj instanceof Date) return new Date(obj);
    if (obj instanceof Array) {
      var arrCopy = [];
      var i;
      for (i = 0; i < obj.length; i++) {
        arrCopy[i] = cloneDeep(obj[i]);
      }
      return arrCopy;
    }
    if (obj instanceof Object) {
      var objCopy = {};
      var key;
      for (key in obj) {
        if (obj.hasOwnProperty(key)) {
          objCopy[key] = cloneDeep(obj[key]);
        }
      }
      return objCopy;
    }
    return obj;
  }
  
  return {
    clone: function(obj) {
      return cloneDeep(obj);
    },
    
    merge: function(target) {
      var sources = Array.prototype.slice.call(arguments, 1);
      var i, source, key;
      
      for (i = 0; i < sources.length; i++) {
        source = sources[i];
        if (isObject(source)) {
          for (key in source) {
            if (source.hasOwnProperty(key)) {
              if (isObject(source[key]) && isObject(target[key])) {
                target[key] = this.merge({}, target[key], source[key]);
              } else {
                target[key] = source[key];
              }
            }
          }
        }
      }
      return target;
    },
    
    debounce: function(func, wait, immediate) {
      var timeout;
      return function executedFunction() {
        var context = this;
        var args = Array.prototype.slice.call(arguments);
        var later = function() {
          timeout = null;
          if (!immediate) func.apply(context, args);
        };
        var callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
      };
    },
    
    throttle: function(func, limit) {
      var inThrottle;
      return function() {
        var context = this;
        var args = Array.prototype.slice.call(arguments);
        if (!inThrottle) {
          func.apply(context, args);
          inThrottle = true;
          setTimeout(function() {
            inThrottle = false;
          }, limit);
        }
      };
    }
  };
};

export var ajaxWrapper = createAjaxWrapper();
export var domWrapper = createDomWrapper();
export var utilWrapper = createUtilWrapper();

export default function boxieWrap(target) {
  if (isString(target) && (target.indexOf("http://") === 0 || target.indexOf("https://") === 0)) {
    return ajaxWrapper;
  }
  
  if (isString(target) && (target.indexOf(".") === 0 || target.indexOf("#") === 0 || target.indexOf("[") === 0)) {
    return domWrapper.select(target);
  }
  
  return createWrapper(target);
}