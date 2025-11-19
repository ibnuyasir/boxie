export let isString   = (value) => typeof value === "string";
export let isFunction = (value) => typeof value === "function";
export let isObject   = (value) => typeof value === "object" && value !== null;
export let isArray    = (value) => Array.isArray(value);
export let isElement  = (value) => value instanceof Element;
export let isNodeList = (value) => value instanceof NodeList;

export let createRecursionGuard = (maxDepth = 100) => {
  let depth = 0;

  return {
    enter() {
      if (depth >= maxDepth) {
        throw new Error("Maximum recursion depth exceeded");
      }
      depth++;
    },
    exit() {
      depth--;
    },
    reset() {
      depth = 0;
    },
    getDepth() {
      return depth;
    }
  };
};

export let toArray = (value) => {
  if (isArray(value)) return value;
  if (isNodeList(value)) return Array.from(value);
  return [value];
};

export let each = (collection, callback) => {
  if (isArray(collection) || isNodeList(collection)) {
    Array.from(collection).forEach(callback);
  } else if (isObject(collection)) {
    Object.keys(collection).forEach((key) => callback(collection[key], key));
  }
};

export let trim = (str) => isString(str) ? str.trim() : "";

export let camelCase = (str) => {
  return str.replace(/-([a-z])/g, (match, letter) => letter.toUpperCase());
};

export let kebabCase = (str) => {
  return str.replace(/([A-Z])/g, "-$1").toLowerCase();
};

export let extend = (target, ...sources) => {
  sources.forEach((source) => {
    if (isObject(source)) {
      Object.keys(source).forEach((key) => {
        target[key] = source[key];
      });
    }
  });
  return target;
};

export let clone = (obj) => {
  if (!isObject(obj)) return obj;
  return isArray(obj) ? [...obj] : { ...obj };
};