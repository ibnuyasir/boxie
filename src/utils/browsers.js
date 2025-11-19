(function(global) {
  'use strict';

  function createBrowserMediator() {
    var browserInfo = platformBroser();
    var features = BrowserFeature();

    function platformBroser() {
      var userAgent = navigator.userAgent;
      var browserInfo = {
        name: "unknown",
        version: "unknown",
        platform: navigator.platform,
        userAgent: userAgent
      };
      if (userAgent.indexOf("Firefox") > -1) {
        browserInfo.name = "Firefox";
        var match = userAgent.match(/Firefox\/(\d+)/);
        browserInfo.version = match[1];
      } else if (userAgent.indexOf("Chrome") > -1) {
        browserInfo.name = "Chrome";
        var match = userAgent.match(/Chrome\/(\d+)/);
        browserInfo.version = match[1];
      } else if (userAgent.indexOf("Safari") > -1) {
        browserInfo.name = "Safari";
        var match = userAgent.match(/Version\/(\d+)/);
        browserInfo.version = match[1];
      } else if (userAgent.indexOf("Edge") > -1) {
        browserInfo.name = "Edge";
        var match = userAgent.match(/Edge\/(\d+)/);
        browserInfo.version = match[1];
      }

      return browserInfo;
    }

    function BrowserFeature() {
      var features = {};

      features.promise = typeof Promise !== 'undefined';
      features.fetch = typeof fetch !== 'undefined';
      features.arrowFunctions = (function() {
        try {

          new Function('return () => {}');
          return true;
        } catch (e) {
          return false;
        }
      })();
      features.constLet = (function() {
        try {
          new Function('"use strict"; var _lf_test = 1; var _cf_test = 2;')();
          return true;
        } catch (e) {
          return false;
        }
      })();
      features.templateLiterals = (function() {
        try {
          new Function('return "template string";')();
          return true;
        } catch (e) {
          return false;
        }
      })();

      features.classList =        typeof document !== 'undefined' && 'classList' in document.documentElement;
      features.querySelector =    typeof document !== 'undefined' && 'querySelector' in document;
      features.addEventListener = typeof window !== 'undefined' && 'addEventListener' in window;
      features.localStorage =     typeof localStorage !== 'undefined';
      features.sessionStorage =   typeof sessionStorage !== 'undefined';

      return features;
    }

    function getBrowserInfo() {
      return browserInfo;
    }

    function getFeatureSupport() {
      return features;
    }

    function isSupported(feature) {
      return !!features[feature];
    }

    function isBrowser(browserName) {
      return browserInfo.name.toLowerCase() === browserName.toLowerCase();
    }

    function getCompatibilityLevel() {
      var totalFeatures = Object.keys(features).length;
      var supportedFeatures = 0;
      var key;

      for (key in features) {
        if (features.hasOwnProperty(key) && features[key]) {
          supportedFeatures++;
        }
      }

      return Math.round((supportedFeatures / totalFeatures) * 100);
    }

    return {
      getBrowserInfo: getBrowserInfo,
      getFeatureSupport: getFeatureSupport,
      isSupported: isSupported,
      isBrowser: isBrowser,
      getCompatibilityLevel: getCompatibilityLevel
    };
  }

  var browserMediator = createBrowserMediator();

  function createCompatibilityFacade(mediator) {

    function getBrowser() {
      return mediator.getBrowserInfo().name;
    }

    function getVersion() {
      return mediator.getBrowserInfo().version;
    }

    function isModern() {
      var info = mediator.getBrowserInfo();
      var modernBrowsers = ['Chrome', 'Firefox', 'Safari', 'Edge'];
      var i;

      for (i = 0; i < modernBrowsers.length; i++) {
        if (modernBrowsers[i] === info.name) {
          return parseInt(info.version, 10) >= 50;
        }
      }

      return false;
    }

    function isFullyCompatible() {
      return mediator.getCompatibilityLevel() >= 80;
    }

    function getReport() {
      return {
        browser: mediator.getBrowserInfo(),
        features: mediator.getFeatureSupport(),
        compatibilityLevel: mediator.getCompatibilityLevel(),
        isModern: isModern(),
        isFullyCompatible: isFullyCompatible()
      };
    }

    function polyfill() {
      if (!mediator.isSupported('promise')) {
        console.warn('Promise not supported, consider adding a polyfill');
      }

      if (!mediator.isSupported('fetch')) {
        console.warn('Fetch API not supported, consider adding a polyfill');
      }
    }

    return {
      getBrowser: getBrowser,
      getVersion: getVersion,
      isModern: isModern,
      isFullyCompatible: isFullyCompatible,
      getReport: getReport,
      polyfill: polyfill
    };
  }

  var compatibility = createCompatibilityFacade(browserMediator);

  var featureDetection = {

    css: function(property, value) {
      if (typeof document === 'undefined') {
        return false;
      }

      var element = document.createElement('div');
      var prefixed = ['Webkit', 'Moz', 'O', 'ms'];
      var i, prefixedProp, capitalized;

      if (property in element.style) {
        if (value === undefined) {
          return true;
        }
        element.style[property] = value;
        return element.style[property] === value;
      }

      capitalized = property.charAt(0).toUpperCase() + property.slice(1);
      for (i = 0; i < prefixed.length; i++) {
        prefixedProp = prefixed[i] + capitalized;
        if (prefixedProp in element.style) {
          if (value === undefined) {
            return true;
          }
          element.style[prefixedProp] = value;
          return element.style[prefixedProp] === value;
        }
      }

      return false;
    },

    mediaQuery: function(query) {
      if (typeof window === 'undefined' || !window.matchMedia) {
        return false;
      }
      return window.matchMedia(query).matches;
    },

    touch: function() {
      return "ontouchstart" in window || navigator.maxTouchPoints > 0;
    },

    deviceOrientation: function() {
      return "DeviceOrientationEvent" in window;
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      browserMediator: browserMediator,
      compatibility: compatibility,
      featureDetection: featureDetection
    };
  } else {
    global.browserMediator = browserMediator;
    global.compatibility = compatibility;
    global.featureDetection = featureDetection;
  }

})(typeof window !== 'undefined' ? window : this);