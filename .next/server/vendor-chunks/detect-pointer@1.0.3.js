"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "vendor-chunks/detect-pointer@1.0.3";
exports.ids = ["vendor-chunks/detect-pointer@1.0.3"];
exports.modules = {

/***/ "(ssr)/./node_modules/.pnpm/detect-pointer@1.0.3/node_modules/detect-pointer/lib/index.js":
/*!******************************************************************************************!*\
  !*** ./node_modules/.pnpm/detect-pointer@1.0.3/node_modules/detect-pointer/lib/index.js ***!
  \******************************************************************************************/
/***/ ((__unused_webpack_module, exports) => {

eval("\n\nObject.defineProperty(exports, \"__esModule\", ({\n  value: true\n}));\nvar detectPointer = {\n  update: function update() {\n    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {\n      detectPointer.fine = window.matchMedia('(pointer: fine)').matches;\n      detectPointer.coarse = window.matchMedia('(pointer: coarse)').matches;\n      detectPointer.none = window.matchMedia('(pointer: none)').matches;\n      detectPointer.anyFine = window.matchMedia('(any-pointer: fine)').matches;\n      detectPointer.anyCoarse = window.matchMedia('(any-pointer: coarse)').matches;\n      detectPointer.anyNone = window.matchMedia('(any-pointer: none)').matches;\n    }\n  }\n};\n\ndetectPointer.update();\nexports[\"default\"] = detectPointer;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHNzcikvLi9ub2RlX21vZHVsZXMvLnBucG0vZGV0ZWN0LXBvaW50ZXJAMS4wLjMvbm9kZV9tb2R1bGVzL2RldGVjdC1wb2ludGVyL2xpYi9pbmRleC5qcyIsIm1hcHBpbmdzIjoiQUFBYTs7QUFFYiw4Q0FBNkM7QUFDN0M7QUFDQSxDQUFDLEVBQUM7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQSxrQkFBZSIsInNvdXJjZXMiOlsiRDpcXEFBQUxlYXJuU3RlcFxcbmV4dC1yZWFjdFxccmVhY3QtbmV4dC1kZW1vXFxub2RlX21vZHVsZXNcXC5wbnBtXFxkZXRlY3QtcG9pbnRlckAxLjAuM1xcbm9kZV9tb2R1bGVzXFxkZXRlY3QtcG9pbnRlclxcbGliXFxpbmRleC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIndXNlIHN0cmljdCc7XG5cbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwge1xuICB2YWx1ZTogdHJ1ZVxufSk7XG52YXIgZGV0ZWN0UG9pbnRlciA9IHtcbiAgdXBkYXRlOiBmdW5jdGlvbiB1cGRhdGUoKSB7XG4gICAgaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnICYmIHR5cGVvZiB3aW5kb3cubWF0Y2hNZWRpYSA9PT0gJ2Z1bmN0aW9uJykge1xuICAgICAgZGV0ZWN0UG9pbnRlci5maW5lID0gd2luZG93Lm1hdGNoTWVkaWEoJyhwb2ludGVyOiBmaW5lKScpLm1hdGNoZXM7XG4gICAgICBkZXRlY3RQb2ludGVyLmNvYXJzZSA9IHdpbmRvdy5tYXRjaE1lZGlhKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgICBkZXRlY3RQb2ludGVyLm5vbmUgPSB3aW5kb3cubWF0Y2hNZWRpYSgnKHBvaW50ZXI6IG5vbmUpJykubWF0Y2hlcztcbiAgICAgIGRldGVjdFBvaW50ZXIuYW55RmluZSA9IHdpbmRvdy5tYXRjaE1lZGlhKCcoYW55LXBvaW50ZXI6IGZpbmUpJykubWF0Y2hlcztcbiAgICAgIGRldGVjdFBvaW50ZXIuYW55Q29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWEoJyhhbnktcG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgICBkZXRlY3RQb2ludGVyLmFueU5vbmUgPSB3aW5kb3cubWF0Y2hNZWRpYSgnKGFueS1wb2ludGVyOiBub25lKScpLm1hdGNoZXM7XG4gICAgfVxuICB9XG59O1xuXG5kZXRlY3RQb2ludGVyLnVwZGF0ZSgpO1xuZXhwb3J0cy5kZWZhdWx0ID0gZGV0ZWN0UG9pbnRlcjsiXSwibmFtZXMiOltdLCJpZ25vcmVMaXN0IjpbMF0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(ssr)/./node_modules/.pnpm/detect-pointer@1.0.3/node_modules/detect-pointer/lib/index.js\n");

/***/ })

};
;