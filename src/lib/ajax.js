import { isObject, extend } from "../utils/helpers.js";

let defaults = {
  method: "GET",
  url: "",
  data: null,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 0,
  credentials: "omit" // "omit", "same-origin", "include"
};

let request = async (options) => {
  var config = extend({}, defaults, options);
  
  let fetchOptions = {
    method: config.method,
    headers: config.headers || {},
    credentials: config.withCredentials ? "include" : config.credentials
  };
  
  if (config.data && ["POST", "PUT", "PATCH"].includes(config.method)) {
    fetchOptions.body = isObject(config.data) 
      ? JSON.stringify(config.data) 
      : config.data;
  }
  
  var controller = new AbortController();
  fetchOptions.signal = controller.signal;
  
  let timeoutId;
  if (config.timeout > 0) {
    timeoutId = setTimeout(() => controller.abort(), config.timeout);
  }
  
  try {
    var response = await fetch(config.url, fetchOptions);
    
    if (timeoutId) clearTimeout(timeoutId);
    
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    
    var contentType = response.headers.get("content-type");
    let data;
    
    if (contentType && contentType.includes("application/json")) {
      data = await response.json();
    } else {
      data = await response.text();
      try {
        data = JSON.parse(data);
      } catch (e) {
      }
    }
    
    return data;
    
  } catch (error) {
    if (timeoutId) clearTimeout(timeoutId);
    
    if (error.name === "AbortError") {
      throw new Error("Request timeout");
    }
    
    if (error instanceof TypeError) {
      throw new Error("Network error");
    }
    
    throw error;
  }
};

let get = (url, options = {}) => {
  return request({ ...options, method: "GET", url });
};

let post = (url, data, options = {}) => {
  return request({ ...options, method: "POST", url, data });
};

let put = (url, data, options = {}) => {
  return request({ ...options, method: "PUT", url, data });
};

let del = (url, options = {}) => {
  return request({ ...options, method: "DELETE", url });
};

let patch = (url, data, options = {}) => {
  return request({ ...options, method: "PATCH", url, data });
};

let Ajax = {
  defaults,
  request,
  get,
  post,
  put,
  delete: del,
  patch
};

export { Ajax, request, get, post, put, del as delete, patch };
export default Ajax;