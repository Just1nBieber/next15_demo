"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "vendor-chunks/detect-hover@1.0.3";
exports.ids = ["vendor-chunks/detect-hover@1.0.3"];
exports.modules = {

/***/ "(ssr)/./node_modules/.pnpm/detect-hover@1.0.3/node_modules/detect-hover/lib/index.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/.pnpm/detect-hover@1.0.3/node_modules/detect-hover/lib/index.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, exports) => {

eval("\n\nObject.defineProperty(exports, \"__esModule\", ({\n  value: true\n}));\nvar detectHover = {\n  update: function update() {\n    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {\n      detectHover.hover = window.matchMedia('(hover: hover)').matches;\n      detectHover.none = window.matchMedia('(hover: none)').matches || window.matchMedia('(hover: on-demand)').matches;\n      detectHover.anyHover = window.matchMedia('(any-hover: hover)').matches;\n      detectHover.anyNone = window.matchMedia('(any-hover: none)').matches || window.matchMedia('(any-hover: on-demand)').matches;\n    }\n  }\n};\n\ndetectHover.update();\nexports[\"default\"] = detectHover;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvLnBucG0vZGV0ZWN0LWhvdmVyQDEuMC4zL25vZGVfbW9kdWxlcy9kZXRlY3QtaG92ZXIvbGliL2luZGV4LmpzIiwibWFwcGluZ3MiOiJBQUFhOztBQUViLDhDQUE2QztBQUM3QztBQUNBLENBQUMsRUFBQztBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0Esa0JBQWUiLCJzb3VyY2VzIjpbIkQ6XFxBQUFMZWFyblN0ZXBcXG5leHQtcmVhY3RcXHJlYWN0LW5leHQtZGVtb1xcbm9kZV9tb2R1bGVzXFwucG5wbVxcZGV0ZWN0LWhvdmVyQDEuMC4zXFxub2RlX21vZHVsZXNcXGRldGVjdC1ob3ZlclxcbGliXFxpbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIndXNlIHN0cmljdCc7XG5cbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwge1xuICB2YWx1ZTogdHJ1ZVxufSk7XG52YXIgZGV0ZWN0SG92ZXIgPSB7XG4gIHVwZGF0ZTogZnVuY3Rpb24gdXBkYXRlKCkge1xuICAgIGlmICh0eXBlb2Ygd2luZG93ICE9PSAndW5kZWZpbmVkJyAmJiB0eXBlb2Ygd2luZG93Lm1hdGNoTWVkaWEgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGRldGVjdEhvdmVyLmhvdmVyID0gd2luZG93Lm1hdGNoTWVkaWEoJyhob3ZlcjogaG92ZXIpJykubWF0Y2hlcztcbiAgICAgIGRldGVjdEhvdmVyLm5vbmUgPSB3aW5kb3cubWF0Y2hNZWRpYSgnKGhvdmVyOiBub25lKScpLm1hdGNoZXMgfHwgd2luZG93Lm1hdGNoTWVkaWEoJyhob3Zlcjogb24tZGVtYW5kKScpLm1hdGNoZXM7XG4gICAgICBkZXRlY3RIb3Zlci5hbnlIb3ZlciA9IHdpbmRvdy5tYXRjaE1lZGlhKCcoYW55LWhvdmVyOiBob3ZlciknKS5tYXRjaGVzO1xuICAgICAgZGV0ZWN0SG92ZXIuYW55Tm9uZSA9IHdpbmRvdy5tYXRjaE1lZGlhKCcoYW55LWhvdmVyOiBub25lKScpLm1hdGNoZXMgfHwgd2luZG93Lm1hdGNoTWVkaWEoJyhhbnktaG92ZXI6IG9uLWRlbWFuZCknKS5tYXRjaGVzO1xuICAgIH1cbiAgfVxufTtcblxuZGV0ZWN0SG92ZXIudXBkYXRlKCk7XG5leHBvcnRzLmRlZmF1bHQgPSBkZXRlY3RIb3ZlcjsiXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbMF0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/.pnpm/detect-hover@1.0.3/node_modules/detect-hover/lib/index.js\n");

/***/ })

};
;