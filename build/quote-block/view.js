/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/react-dom/client.js"
/*!******************************************!*\
  !*** ./node_modules/react-dom/client.js ***!
  \******************************************/
(__unused_webpack_module, exports, __webpack_require__) {



var m = __webpack_require__(/*! react-dom */ "react-dom");
if (false) // removed by dead control flow
{} else {
  var i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  exports.createRoot = function(c, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.createRoot(c, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
  exports.hydrateRoot = function(c, h, o) {
    i.usingClientEntryPoint = true;
    try {
      return m.hydrateRoot(c, h, o);
    } finally {
      i.usingClientEntryPoint = false;
    }
  };
}


/***/ },

/***/ "./src/quote-block/Components/Frontend/BlockMain.js"
/*!**********************************************************!*\
  !*** ./src/quote-block/Components/Frontend/BlockMain.js ***!
  \**********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _Style__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Style */ "./src/quote-block/Style.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);



const BlockMain = ({
  attributes
}) => {
  const {
    quote,
    cite
  } = attributes;
  const iconType = attributes.iconType || 'remix';
  const remixIcon = attributes.remixIcon || 'ri-star-fill';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Style__WEBPACK_IMPORTED_MODULE_1__["default"], {
      attributes: attributes
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
      className: "block-quote-wrapper",
      children: [iconType === 'remix' && remixIcon && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "custom-icon",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("i", {
          className: remixIcon
        })
      }), iconType === 'svg' && attributes.svgIcon && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("span", {
        className: "custom-icon",
        dangerouslySetInnerHTML: {
          __html: attributes.svgIcon
        }
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.RichText.Content, {
        tagName: "blockquote",
        value: quote,
        className: "blockquote"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_0__.RichText.Content, {
        tagName: "cite",
        value: cite,
        className: "blockquote-cite"
      })]
    })]
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlockMain);

/***/ },

/***/ "./src/quote-block/Style.js"
/*!**********************************!*\
  !*** ./src/quote-block/Style.js ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__);
/**
 * Style.js
 * -------------------------------------------------
 * Generates <style> tag with:
 *   • Heading, Description, Button: typography, colour, padding, margin (responsive)
 *   • Section background (solid colour OR gradient)
 *   • Section padding & margin (responsive)
 */


const Style = ({
  attributes
}) => {
  const {
    citeColor,
    citeTypography,
    sectionPadding,
    sectionMargin,
    bgType,
    bgColor,
    bgGradient1,
    bgGradient2,
    bgGradientAngle,
    quoteTypography,
    quoteColor,
    quoteMargin
  } = attributes;

  /* ------------------------------------------------------------------
     HELPER: value + unit → CSS string (e.g. 20 → "20px")
     ------------------------------------------------------------------ */
  const formatSide = (val, unit = 'px') => {
    if (val === undefined || val === null || val === '') return `0${unit}`;
    const v = String(val).trim();
    return /\d\s*(px|%|em|rem|vh|vw)$/.test(v) ? v : `${v}${unit}`;
  };

  /* ------------------------------------------------------------------
     HELPER: responsive padding / margin strings (supports isLinked)
     ------------------------------------------------------------------ */
  const getResponsive = obj => {
    const desktop = obj?.desktop || {};
    const tablet = obj?.tablet || {};
    const mobile = obj?.mobile || {};
    const unitD = desktop.unit || 'px';
    const unitT = tablet.unit || unitD;
    const unitM = mobile.unit || unitT;
    const fmt = (side, u) => formatSide(side, u);

    // ---- Desktop -------------------------------------------------
    const dTop = fmt(desktop.top, unitD);
    const d = desktop.isLinked ? Array(4).fill(dTop).join(' ') : [fmt(desktop.top, unitD), fmt(desktop.right, unitD), fmt(desktop.bottom, unitD), fmt(desktop.left, unitD)].join(' ');

    // ---- Tablet --------------------------------------------------
    const tTop = fmt(tablet.top, unitT);
    const t = tablet.isLinked ? Array(4).fill(tTop).join(' ') : [fmt(tablet.top, unitT), fmt(tablet.right, unitT), fmt(tablet.bottom, unitT), fmt(tablet.left, unitT)].join(' ');

    // ---- Mobile --------------------------------------------------
    const mTop = fmt(mobile.top, unitM);
    const m = mobile.isLinked ? Array(4).fill(mTop).join(' ') : [fmt(mobile.top, unitM), fmt(mobile.right, unitM), fmt(mobile.bottom, unitM), fmt(mobile.left, unitM)].join(' ');
    return {
      desktop: d,
      tablet: t,
      mobile: m
    };
  };

  /* ------------------------------------------------------------------
     Padding / Margin for every element
     ------------------------------------------------------------------ */
  // const subHeadingPad = getResponsive(subHeadingPadding);
  // const subHeadingMar = getResponsive(subHeadingMargin);
  // const headingPad = getResponsive(headingPadding);
  // const headingMar = getResponsive(headingMargin);
  // const descPad = getResponsive(descriptionPadding);
  // const descMar = getResponsive(descriptionMargin);
  // const buttonPad = getResponsive(buttonPadding);
  // const buttonMar = getResponsive(buttonMargin);
  const quoteMar = getResponsive(quoteMargin);
  const sectionPad = getResponsive(sectionPadding);
  const sectionMar = getResponsive(sectionMargin);

  /* ------------------------------------------------------------------
     BACKGROUND: solid colour or 2-colour gradient
     ------------------------------------------------------------------ */
  const backgroundCSS = (() => {
    if (bgType === 'gradient' && bgGradient1) {
      const stops = [`${bgGradient1} 0%`];
      stops.push(bgGradient2 ? `${bgGradient2} 100%` : `${bgGradient1}00 100%`);
      const angle = bgGradientAngle ?? 90;
      const map = {
        0: 'to right',
        90: 'to bottom',
        180: 'to left',
        270: 'to top'
      };
      const direction = map[angle] || `${angle}deg`;
      return `linear-gradient(${direction}, ${stops.join(', ')})`;
    }
    return bgColor;
  })();

  /* ------------------------------------------------------------------
     TYPOGRAPHY helper
     ------------------------------------------------------------------ */
  const typo = (family, weight, transform, size, lh) => `
		${family ? `font-family: ${family};` : ''}
		${weight ? `font-weight: ${weight};` : ''}
		${transform ? `text-transform: ${transform};` : ''}
		font-size: ${size || '14px'};
		line-height: ${lh || 1.4};
	`;

  /* ------------------------------------------------------------------
     RENDER <style>
     ------------------------------------------------------------------ */
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("style", {
    children: `
				/* -------------------------------------------------
				   DESKTOP
				   ------------------------------------------------- */
                   .wp-block-create-block-quote-block {
                        padding: ${sectionPad.desktop};
                        margin: ${sectionMar.desktop};
                        background: ${backgroundCSS};
                   }
                   .wp-block-create-block-quote-block blockquote {
                    ${typo(quoteTypography.desktop.fontFamily, quoteTypography.desktop.fontWeight, quoteTypography.desktop.textTransform, quoteTypography.desktop.fontSize, quoteTypography.desktop.lineHeight)}
                    color: ${quoteColor};
                    margin: ${quoteMar.desktop};
                   }
                   .wp-block-create-block-quote-block cite {
                    ${typo(citeTypography.desktop.fontFamily, citeTypography.desktop.fontWeight, citeTypography.desktop.textTransform, citeTypography.desktop.fontSize, citeTypography.desktop.lineHeight)}
                    color: ${citeColor};
                   }
                    .wp-block-create-block-quote-block .block-quote-wrapper .custom-icon {
                        position: absolute;
                        top: ${attributes.iconOffsetY}px;
                        left: ${attributes.iconOffsetX}px;
                    }
                    .wp-block-create-block-quote-block .block-quote-wrapper .custom-icon svg {
                        width: ${attributes.iconSize}px;
                        height: ${attributes.iconSize}px;
                        fill: ${attributes.iconColor};
                    }
                        .wp-block-create-block-quote-block .block-quote-wrapper .custom-icon i {
                        font-size: ${attributes.iconSize}px;
                        color: ${attributes.iconColor};
                    }
				/* -------------------------------------------------
				   TABLET (≤1024px)
				   ------------------------------------------------- */
				@media (max-width: 1024px) {
                    .wp-block-create-block-quote-block {
                        padding: ${sectionPad.tablet};
                        margin: ${sectionMar.tablet};
                   }
                    .wp-block-create-block-quote-block blockquote {
                    ${typo(quoteTypography.tablet.fontFamily, quoteTypography.tablet.fontWeight, quoteTypography.tablet.textTransform, quoteTypography.tablet.fontSize, quoteTypography.tablet.lineHeight)}
                    margin: ${quoteMar.tablet};
                   }
                   .wp-block-create-block-quote-block cite {
                    ${typo(citeTypography.tablet.fontFamily, citeTypography.tablet.fontWeight, citeTypography.tablet.textTransform, citeTypography.tablet.fontSize, citeTypography.tablet.lineHeight)}
                   }
				}

				/* -------------------------------------------------
				   MOBILE (≤767px)
				   ------------------------------------------------- */
				@media (max-width: 767px) {
                    .wp-block-create-block-quote-block {
                        padding: ${sectionPad.mobile};
                        margin: ${sectionMar.mobile};
                    }
                    .wp-block-create-block-quote-block blockquote {
                    ${typo(quoteTypography.mobile.fontFamily, quoteTypography.mobile.fontWeight, quoteTypography.mobile.textTransform, quoteTypography.mobile.fontSize, quoteTypography.mobile.lineHeight)}
                    margin: ${quoteMar.mobile};
                   }
                   .wp-block-create-block-quote-block cite {
                    ${typo(citeTypography.mobile.fontFamily, citeTypography.mobile.fontWeight, citeTypography.mobile.textTransform, citeTypography.mobile.fontSize, citeTypography.mobile.lineHeight)}
                   }
				}
			`
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Style);

/***/ },

/***/ "./src/quote-block/style.scss"
/*!************************************!*\
  !*** ./src/quote-block/style.scss ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/quote-block/view.js"
/*!*********************************!*\
  !*** ./src/quote-block/view.js ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var react_dom_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react-dom/client */ "./node_modules/react-dom/client.js");
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "./src/quote-block/style.scss");
/* harmony import */ var _Components_Frontend_BlockMain__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Components/Frontend/BlockMain */ "./src/quote-block/Components/Frontend/BlockMain.js");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);
// @ts-ignore




document.addEventListener('DOMContentLoaded', () => {
  const blockNameEls = document.querySelectorAll('.wp-block-create-block-quote-block');
  blockNameEls.forEach(blockNameEl => {
    const attributes = JSON.parse(blockNameEl.dataset.attributes);
    (0,react_dom_client__WEBPACK_IMPORTED_MODULE_0__.createRoot)(blockNameEl).render(/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Components_Frontend_BlockMain__WEBPACK_IMPORTED_MODULE_2__["default"], {
        attributes: attributes
      })
    }));
    blockNameEl?.removeAttribute('data-attributes');
  });
});

/***/ },

/***/ "@wordpress/block-editor"
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
(module) {

module.exports = window["wp"]["blockEditor"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["i18n"];

/***/ },

/***/ "react-dom"
/*!***************************!*\
  !*** external "ReactDOM" ***!
  \***************************/
(module) {

module.exports = window["ReactDOM"];

/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

module.exports = window["ReactJSXRuntime"];

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"quote-block/view": 0,
/******/ 			"quote-block/style-view": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = globalThis["webpackChunkquote_block"] = globalThis["webpackChunkquote_block"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["quote-block/style-view"], () => (__webpack_require__("./src/quote-block/view.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=view.js.map