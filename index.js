/**
 * BoxieJS - A lightweight library for client-side
 * 
 * This file as the main entry point for build BoxieJS, exporting core functionality and utilities
 * for working with the DOM, making Async Ajax req, and accessing helper functions and browser compatibility features
 * 
 * @module BoxieJS
 * @version 0.0.1
 * @exports {Object} boxie - Core Boxie object (default export)
 * @exports {Function} set - DOM element setter utility
 * @exports {Object} DOM - DOM manipulation utilities
 * @exports {Function} ready - DOM ready state checker
 * @exports {Function} ajax - AJAX request handler
 * @exports {Object} helpers - Collection of helper utilities
 * @exports {Function} wrap - General wrapper utility
 * @exports {Function} ajaxWrapper - AJAX-specific wrapper
 * @exports {Function} domWrapper - DOM-specific wrapper
 * @exports {Function} utilWrapper - Utility-specific wrapper
 * @exports {Object} compatibility - Browser compatibility utilities
 * @exports {Object} featureDetection - Feature detection utilities
 */

import boxie from "./src/core.js";
import { set, DOM, ready } from "./src/lib/dom.js";
import ajax from "./src/lib/ajax.js";
import * as helpers from "./src/utils/helpers.js";
import { wrap, ajaxWrapper, domWrapper, utilWrapper } from "./src/wrapper.js";
import { compatibility, featureDetection } from "./src/utils/browsers.js";

export { 
  boxie as default, 
  set, DOM, 
  ready, ajax, 
  helpers, wrap, 
  ajaxWrapper, domWrapper, 
  utilWrapper, compatibility, 
  featureDetection 
};

if (typeof window !== "undefined") {
  window.Boxie = boxie;
  window.set = set;
}