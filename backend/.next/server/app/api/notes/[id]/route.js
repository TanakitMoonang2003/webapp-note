"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "app/api/notes/[id]/route";
exports.ids = ["app/api/notes/[id]/route"];
exports.modules = {

/***/ "mongodb":
/*!**************************!*\
  !*** external "mongodb" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("mongodb");

/***/ }),

/***/ "./action-async-storage.external":
/*!*******************************************************************************!*\
  !*** external "next/dist/client/components/action-async-storage.external.js" ***!
  \*******************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/action-async-storage.external.js");

/***/ }),

/***/ "./request-async-storage.external":
/*!********************************************************************************!*\
  !*** external "next/dist/client/components/request-async-storage.external.js" ***!
  \********************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/request-async-storage.external.js");

/***/ }),

/***/ "./static-generation-async-storage.external":
/*!******************************************************************************************!*\
  !*** external "next/dist/client/components/static-generation-async-storage.external.js" ***!
  \******************************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/client/components/static-generation-async-storage.external.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-page.runtime.dev.js":
/*!*************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-page.runtime.dev.js" ***!
  \*************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-page.runtime.dev.js");

/***/ }),

/***/ "next/dist/compiled/next-server/app-route.runtime.dev.js":
/*!**************************************************************************!*\
  !*** external "next/dist/compiled/next-server/app-route.runtime.dev.js" ***!
  \**************************************************************************/
/***/ ((module) => {

module.exports = require("next/dist/compiled/next-server/app-route.runtime.dev.js");

/***/ }),

/***/ "buffer":
/*!*************************!*\
  !*** external "buffer" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("buffer");

/***/ }),

/***/ "crypto":
/*!*************************!*\
  !*** external "crypto" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("crypto");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

module.exports = require("stream");

/***/ }),

/***/ "util":
/*!***********************!*\
  !*** external "util" ***!
  \***********************/
/***/ ((module) => {

module.exports = require("util");

/***/ }),

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fnotes%2F%5Bid%5D%2Froute&page=%2Fapi%2Fnotes%2F%5Bid%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fnotes%2F%5Bid%5D%2Froute.ts&appDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fnotes%2F%5Bid%5D%2Froute&page=%2Fapi%2Fnotes%2F%5Bid%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fnotes%2F%5Bid%5D%2Froute.ts&appDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var D_Expoler_Project_note_app_backend_app_api_notes_id_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/notes/[id]/route.ts */ \"(rsc)/./app/api/notes/[id]/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/notes/[id]/route\",\n        pathname: \"/api/notes/[id]\",\n        filename: \"route\",\n        bundlePath: \"app/api/notes/[id]/route\"\n    },\n    resolvedPagePath: \"D:\\\\Expoler\\\\Project\\\\note-app\\\\backend\\\\app\\\\api\\\\notes\\\\[id]\\\\route.ts\",\n    nextConfigOutput,\n    userland: D_Expoler_Project_note_app_backend_app_api_notes_id_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks } = routeModule;\nconst originalPathname = \"/api/notes/[id]/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZub3RlcyUyRiU1QmlkJTVEJTJGcm91dGUmcGFnZT0lMkZhcGklMkZub3RlcyUyRiU1QmlkJTVEJTJGcm91dGUmYXBwUGF0aHM9JnBhZ2VQYXRoPXByaXZhdGUtbmV4dC1hcHAtZGlyJTJGYXBpJTJGbm90ZXMlMkYlNUJpZCU1RCUyRnJvdXRlLnRzJmFwcERpcj1EJTNBJTVDRXhwb2xlciU1Q1Byb2plY3QlNUNub3RlLWFwcCU1Q2JhY2tlbmQlNUNhcHAmcGFnZUV4dGVuc2lvbnM9dHN4JnBhZ2VFeHRlbnNpb25zPXRzJnBhZ2VFeHRlbnNpb25zPWpzeCZwYWdlRXh0ZW5zaW9ucz1qcyZyb290RGlyPUQlM0ElNUNFeHBvbGVyJTVDUHJvamVjdCU1Q25vdGUtYXBwJTVDYmFja2VuZCZpc0Rldj10cnVlJnRzY29uZmlnUGF0aD10c2NvbmZpZy5qc29uJmJhc2VQYXRoPSZhc3NldFByZWZpeD0mbmV4dENvbmZpZ091dHB1dD0mcHJlZmVycmVkUmVnaW9uPSZtaWRkbGV3YXJlQ29uZmlnPWUzMCUzRCEiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQXNHO0FBQ3ZDO0FBQ2M7QUFDd0I7QUFDckc7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCLGdIQUFtQjtBQUMzQztBQUNBLGNBQWMseUVBQVM7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBLFlBQVk7QUFDWixDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0EsUUFBUSxpRUFBaUU7QUFDekU7QUFDQTtBQUNBLFdBQVcsNEVBQVc7QUFDdEI7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUN1SDs7QUFFdkgiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9ub3RlLWFwcC1iYWNrZW5kLz9lMjgwIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUtbW9kdWxlcy9hcHAtcm91dGUvbW9kdWxlLmNvbXBpbGVkXCI7XG5pbXBvcnQgeyBSb3V0ZUtpbmQgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUta2luZFwiO1xuaW1wb3J0IHsgcGF0Y2hGZXRjaCBhcyBfcGF0Y2hGZXRjaCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2xpYi9wYXRjaC1mZXRjaFwiO1xuaW1wb3J0ICogYXMgdXNlcmxhbmQgZnJvbSBcIkQ6XFxcXEV4cG9sZXJcXFxcUHJvamVjdFxcXFxub3RlLWFwcFxcXFxiYWNrZW5kXFxcXGFwcFxcXFxhcGlcXFxcbm90ZXNcXFxcW2lkXVxcXFxyb3V0ZS50c1wiO1xuLy8gV2UgaW5qZWN0IHRoZSBuZXh0Q29uZmlnT3V0cHV0IGhlcmUgc28gdGhhdCB3ZSBjYW4gdXNlIHRoZW0gaW4gdGhlIHJvdXRlXG4vLyBtb2R1bGUuXG5jb25zdCBuZXh0Q29uZmlnT3V0cHV0ID0gXCJcIlxuY29uc3Qgcm91dGVNb2R1bGUgPSBuZXcgQXBwUm91dGVSb3V0ZU1vZHVsZSh7XG4gICAgZGVmaW5pdGlvbjoge1xuICAgICAgICBraW5kOiBSb3V0ZUtpbmQuQVBQX1JPVVRFLFxuICAgICAgICBwYWdlOiBcIi9hcGkvbm90ZXMvW2lkXS9yb3V0ZVwiLFxuICAgICAgICBwYXRobmFtZTogXCIvYXBpL25vdGVzL1tpZF1cIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL25vdGVzL1tpZF0vcm91dGVcIlxuICAgIH0sXG4gICAgcmVzb2x2ZWRQYWdlUGF0aDogXCJEOlxcXFxFeHBvbGVyXFxcXFByb2plY3RcXFxcbm90ZS1hcHBcXFxcYmFja2VuZFxcXFxhcHBcXFxcYXBpXFxcXG5vdGVzXFxcXFtpZF1cXFxccm91dGUudHNcIixcbiAgICBuZXh0Q29uZmlnT3V0cHV0LFxuICAgIHVzZXJsYW5kXG59KTtcbi8vIFB1bGwgb3V0IHRoZSBleHBvcnRzIHRoYXQgd2UgbmVlZCB0byBleHBvc2UgZnJvbSB0aGUgbW9kdWxlLiBUaGlzIHNob3VsZFxuLy8gYmUgZWxpbWluYXRlZCB3aGVuIHdlJ3ZlIG1vdmVkIHRoZSBvdGhlciByb3V0ZXMgdG8gdGhlIG5ldyBmb3JtYXQuIFRoZXNlXG4vLyBhcmUgdXNlZCB0byBob29rIGludG8gdGhlIHJvdXRlLlxuY29uc3QgeyByZXF1ZXN0QXN5bmNTdG9yYWdlLCBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcyB9ID0gcm91dGVNb2R1bGU7XG5jb25zdCBvcmlnaW5hbFBhdGhuYW1lID0gXCIvYXBpL25vdGVzL1tpZF0vcm91dGVcIjtcbmZ1bmN0aW9uIHBhdGNoRmV0Y2goKSB7XG4gICAgcmV0dXJuIF9wYXRjaEZldGNoKHtcbiAgICAgICAgc2VydmVySG9va3MsXG4gICAgICAgIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2VcbiAgICB9KTtcbn1cbmV4cG9ydCB7IHJvdXRlTW9kdWxlLCByZXF1ZXN0QXN5bmNTdG9yYWdlLCBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgb3JpZ2luYWxQYXRobmFtZSwgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fnotes%2F%5Bid%5D%2Froute&page=%2Fapi%2Fnotes%2F%5Bid%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fnotes%2F%5Bid%5D%2Froute.ts&appDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./app/api/notes/[id]/route.ts":
/*!*************************************!*\
  !*** ./app/api/notes/[id]/route.ts ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   DELETE: () => (/* binding */ DELETE),\n/* harmony export */   PUT: () => (/* binding */ PUT)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var next_headers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/headers */ \"(rsc)/./node_modules/next/dist/api/headers.js\");\n/* harmony import */ var mongodb__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! mongodb */ \"mongodb\");\n/* harmony import */ var mongodb__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(mongodb__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _lib_mongo__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../lib/mongo */ \"(rsc)/./lib/mongo.ts\");\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../lib/auth */ \"(rsc)/./lib/auth.ts\");\n\n\n\n\n\nasync function PUT(_req, { params }) {\n    const jar = (0,next_headers__WEBPACK_IMPORTED_MODULE_1__.cookies)();\n    const token = jar.get(\"token\")?.value;\n    if (!token) return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        message: \"unauthorized\"\n    }, {\n        status: 401\n    });\n    const payload = (0,_lib_auth__WEBPACK_IMPORTED_MODULE_4__.verifyJwt)(token);\n    const db = await (0,_lib_mongo__WEBPACK_IMPORTED_MODULE_3__.getDb)();\n    const _id = new mongodb__WEBPACK_IMPORTED_MODULE_2__.ObjectId(params.id);\n    const body = await _req.json();\n    const update = {\n        updatedAt: new Date()\n    };\n    if (body.title !== undefined) update.title = body.title;\n    if (body.content !== undefined) update.content = body.content;\n    await db.collection(\"notes\").updateOne({\n        _id,\n        userId: payload.sub\n    }, {\n        $set: update\n    });\n    const updated = await db.collection(\"notes\").findOne({\n        _id,\n        userId: payload.sub\n    });\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json(updated);\n}\nasync function DELETE(_req, { params }) {\n    const jar = (0,next_headers__WEBPACK_IMPORTED_MODULE_1__.cookies)();\n    const token = jar.get(\"token\")?.value;\n    if (!token) return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        message: \"unauthorized\"\n    }, {\n        status: 401\n    });\n    const payload = (0,_lib_auth__WEBPACK_IMPORTED_MODULE_4__.verifyJwt)(token);\n    const db = await (0,_lib_mongo__WEBPACK_IMPORTED_MODULE_3__.getDb)();\n    const _id = new mongodb__WEBPACK_IMPORTED_MODULE_2__.ObjectId(params.id);\n    await db.collection(\"notes\").deleteOne({\n        _id,\n        userId: payload.sub\n    });\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        ok: true\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL25vdGVzL1tpZF0vcm91dGUudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7QUFBMEM7QUFDSjtBQUNKO0FBQ1c7QUFDRztBQUV6QyxlQUFlSyxJQUFJQyxJQUFhLEVBQUUsRUFBRUMsTUFBTSxFQUE4QjtJQUM3RSxNQUFNQyxNQUFNUCxxREFBT0E7SUFDbkIsTUFBTVEsUUFBUUQsSUFBSUUsR0FBRyxDQUFDLFVBQVVDO0lBQ2hDLElBQUksQ0FBQ0YsT0FBTyxPQUFPVCxxREFBWUEsQ0FBQ1ksSUFBSSxDQUFDO1FBQUVDLFNBQVM7SUFBZSxHQUFHO1FBQUVDLFFBQVE7SUFBSTtJQUNoRixNQUFNQyxVQUFVWCxvREFBU0EsQ0FBa0JLO0lBRTNDLE1BQU1PLEtBQUssTUFBTWIsaURBQUtBO0lBQ3RCLE1BQU1jLE1BQU0sSUFBSWYsNkNBQVFBLENBQUNLLE9BQU9XLEVBQUU7SUFDbEMsTUFBTUMsT0FBTyxNQUFNYixLQUFLTSxJQUFJO0lBQzVCLE1BQU1RLFNBQWM7UUFBRUMsV0FBVyxJQUFJQztJQUFPO0lBQzVDLElBQUlILEtBQUtJLEtBQUssS0FBS0MsV0FBV0osT0FBT0csS0FBSyxHQUFHSixLQUFLSSxLQUFLO0lBQ3ZELElBQUlKLEtBQUtNLE9BQU8sS0FBS0QsV0FBV0osT0FBT0ssT0FBTyxHQUFHTixLQUFLTSxPQUFPO0lBQzdELE1BQU1ULEdBQUdVLFVBQVUsQ0FBQyxTQUFTQyxTQUFTLENBQUM7UUFBRVY7UUFBS1csUUFBUWIsUUFBUWMsR0FBRztJQUFDLEdBQUc7UUFBRUMsTUFBTVY7SUFBTztJQUNwRixNQUFNVyxVQUFVLE1BQU1mLEdBQUdVLFVBQVUsQ0FBQyxTQUFTTSxPQUFPLENBQUM7UUFBRWY7UUFBS1csUUFBUWIsUUFBUWMsR0FBRztJQUFDO0lBQ2hGLE9BQU83QixxREFBWUEsQ0FBQ1ksSUFBSSxDQUFDbUI7QUFDM0I7QUFFTyxlQUFlRSxPQUFPM0IsSUFBYSxFQUFFLEVBQUVDLE1BQU0sRUFBOEI7SUFDaEYsTUFBTUMsTUFBTVAscURBQU9BO0lBQ25CLE1BQU1RLFFBQVFELElBQUlFLEdBQUcsQ0FBQyxVQUFVQztJQUNoQyxJQUFJLENBQUNGLE9BQU8sT0FBT1QscURBQVlBLENBQUNZLElBQUksQ0FBQztRQUFFQyxTQUFTO0lBQWUsR0FBRztRQUFFQyxRQUFRO0lBQUk7SUFDaEYsTUFBTUMsVUFBVVgsb0RBQVNBLENBQWtCSztJQUUzQyxNQUFNTyxLQUFLLE1BQU1iLGlEQUFLQTtJQUN0QixNQUFNYyxNQUFNLElBQUlmLDZDQUFRQSxDQUFDSyxPQUFPVyxFQUFFO0lBQ2xDLE1BQU1GLEdBQUdVLFVBQVUsQ0FBQyxTQUFTUSxTQUFTLENBQUM7UUFBRWpCO1FBQUtXLFFBQVFiLFFBQVFjLEdBQUc7SUFBQztJQUNsRSxPQUFPN0IscURBQVlBLENBQUNZLElBQUksQ0FBQztRQUFFdUIsSUFBSTtJQUFLO0FBQ3RDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbm90ZS1hcHAtYmFja2VuZC8uL2FwcC9hcGkvbm90ZXMvW2lkXS9yb3V0ZS50cz9mNzBlIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5leHRSZXNwb25zZSB9IGZyb20gJ25leHQvc2VydmVyJ1xuaW1wb3J0IHsgY29va2llcyB9IGZyb20gJ25leHQvaGVhZGVycydcbmltcG9ydCB7IE9iamVjdElkIH0gZnJvbSAnbW9uZ29kYidcbmltcG9ydCB7IGdldERiIH0gZnJvbSAnLi4vLi4vLi4vLi4vbGliL21vbmdvJ1xuaW1wb3J0IHsgdmVyaWZ5Snd0IH0gZnJvbSAnLi4vLi4vLi4vLi4vbGliL2F1dGgnXG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBQVVQoX3JlcTogUmVxdWVzdCwgeyBwYXJhbXMgfTogeyBwYXJhbXM6IHsgaWQ6IHN0cmluZyB9IH0pIHtcbiAgY29uc3QgamFyID0gY29va2llcygpXG4gIGNvbnN0IHRva2VuID0gamFyLmdldCgndG9rZW4nKT8udmFsdWVcbiAgaWYgKCF0b2tlbikgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogJ3VuYXV0aG9yaXplZCcgfSwgeyBzdGF0dXM6IDQwMSB9KVxuICBjb25zdCBwYXlsb2FkID0gdmVyaWZ5Snd0PHsgc3ViOiBzdHJpbmcgfT4odG9rZW4pXG5cbiAgY29uc3QgZGIgPSBhd2FpdCBnZXREYigpXG4gIGNvbnN0IF9pZCA9IG5ldyBPYmplY3RJZChwYXJhbXMuaWQpXG4gIGNvbnN0IGJvZHkgPSBhd2FpdCBfcmVxLmpzb24oKVxuICBjb25zdCB1cGRhdGU6IGFueSA9IHsgdXBkYXRlZEF0OiBuZXcgRGF0ZSgpIH1cbiAgaWYgKGJvZHkudGl0bGUgIT09IHVuZGVmaW5lZCkgdXBkYXRlLnRpdGxlID0gYm9keS50aXRsZVxuICBpZiAoYm9keS5jb250ZW50ICE9PSB1bmRlZmluZWQpIHVwZGF0ZS5jb250ZW50ID0gYm9keS5jb250ZW50XG4gIGF3YWl0IGRiLmNvbGxlY3Rpb24oJ25vdGVzJykudXBkYXRlT25lKHsgX2lkLCB1c2VySWQ6IHBheWxvYWQuc3ViIH0sIHsgJHNldDogdXBkYXRlIH0pXG4gIGNvbnN0IHVwZGF0ZWQgPSBhd2FpdCBkYi5jb2xsZWN0aW9uKCdub3RlcycpLmZpbmRPbmUoeyBfaWQsIHVzZXJJZDogcGF5bG9hZC5zdWIgfSlcbiAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHVwZGF0ZWQpXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBERUxFVEUoX3JlcTogUmVxdWVzdCwgeyBwYXJhbXMgfTogeyBwYXJhbXM6IHsgaWQ6IHN0cmluZyB9IH0pIHtcbiAgY29uc3QgamFyID0gY29va2llcygpXG4gIGNvbnN0IHRva2VuID0gamFyLmdldCgndG9rZW4nKT8udmFsdWVcbiAgaWYgKCF0b2tlbikgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogJ3VuYXV0aG9yaXplZCcgfSwgeyBzdGF0dXM6IDQwMSB9KVxuICBjb25zdCBwYXlsb2FkID0gdmVyaWZ5Snd0PHsgc3ViOiBzdHJpbmcgfT4odG9rZW4pXG5cbiAgY29uc3QgZGIgPSBhd2FpdCBnZXREYigpXG4gIGNvbnN0IF9pZCA9IG5ldyBPYmplY3RJZChwYXJhbXMuaWQpXG4gIGF3YWl0IGRiLmNvbGxlY3Rpb24oJ25vdGVzJykuZGVsZXRlT25lKHsgX2lkLCB1c2VySWQ6IHBheWxvYWQuc3ViIH0pXG4gIHJldHVybiBOZXh0UmVzcG9uc2UuanNvbih7IG9rOiB0cnVlIH0pXG59XG5cblxuIl0sIm5hbWVzIjpbIk5leHRSZXNwb25zZSIsImNvb2tpZXMiLCJPYmplY3RJZCIsImdldERiIiwidmVyaWZ5Snd0IiwiUFVUIiwiX3JlcSIsInBhcmFtcyIsImphciIsInRva2VuIiwiZ2V0IiwidmFsdWUiLCJqc29uIiwibWVzc2FnZSIsInN0YXR1cyIsInBheWxvYWQiLCJkYiIsIl9pZCIsImlkIiwiYm9keSIsInVwZGF0ZSIsInVwZGF0ZWRBdCIsIkRhdGUiLCJ0aXRsZSIsInVuZGVmaW5lZCIsImNvbnRlbnQiLCJjb2xsZWN0aW9uIiwidXBkYXRlT25lIiwidXNlcklkIiwic3ViIiwiJHNldCIsInVwZGF0ZWQiLCJmaW5kT25lIiwiREVMRVRFIiwiZGVsZXRlT25lIiwib2siXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./app/api/notes/[id]/route.ts\n");

/***/ }),

/***/ "(rsc)/./lib/auth.ts":
/*!*********************!*\
  !*** ./lib/auth.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   comparePassword: () => (/* binding */ comparePassword),\n/* harmony export */   hashPassword: () => (/* binding */ hashPassword),\n/* harmony export */   signJwt: () => (/* binding */ signJwt),\n/* harmony export */   verifyJwt: () => (/* binding */ verifyJwt)\n/* harmony export */ });\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jsonwebtoken */ \"(rsc)/./node_modules/jsonwebtoken/index.js\");\n/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! bcryptjs */ \"(rsc)/./node_modules/bcryptjs/index.js\");\n/* harmony import */ var bcryptjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(bcryptjs__WEBPACK_IMPORTED_MODULE_1__);\n\n\nconst JWT_SECRET = process.env.JWT_SECRET || \"dev-secret-change-me\";\nconst JWT_EXPIRES = process.env.JWT_EXPIRES || \"7d\";\nfunction signJwt(payload) {\n    return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default().sign(payload, JWT_SECRET, {\n        expiresIn: JWT_EXPIRES\n    });\n}\nfunction verifyJwt(token) {\n    return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default().verify(token, JWT_SECRET);\n}\nasync function hashPassword(plain) {\n    const salt = await bcryptjs__WEBPACK_IMPORTED_MODULE_1___default().genSalt(10);\n    return bcryptjs__WEBPACK_IMPORTED_MODULE_1___default().hash(plain, salt);\n}\nasync function comparePassword(plain, hash) {\n    return bcryptjs__WEBPACK_IMPORTED_MODULE_1___default().compare(plain, hash);\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvYXV0aC50cyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUE4QjtBQUNEO0FBRTdCLE1BQU1FLGFBQWFDLFFBQVFDLEdBQUcsQ0FBQ0YsVUFBVSxJQUFJO0FBQzdDLE1BQU1HLGNBQWNGLFFBQVFDLEdBQUcsQ0FBQ0MsV0FBVyxJQUFJO0FBRXhDLFNBQVNDLFFBQVFDLE9BQWU7SUFDckMsT0FBT1Asd0RBQVEsQ0FBQ08sU0FBU0wsWUFBWTtRQUFFTyxXQUFXSjtJQUFZO0FBQ2hFO0FBRU8sU0FBU0ssVUFBbUJDLEtBQWE7SUFDOUMsT0FBT1gsMERBQVUsQ0FBQ1csT0FBT1Q7QUFDM0I7QUFFTyxlQUFlVyxhQUFhQyxLQUFhO0lBQzlDLE1BQU1DLE9BQU8sTUFBTWQsdURBQWMsQ0FBQztJQUNsQyxPQUFPQSxvREFBVyxDQUFDYSxPQUFPQztBQUM1QjtBQUVPLGVBQWVHLGdCQUFnQkosS0FBYSxFQUFFRyxJQUFZO0lBQy9ELE9BQU9oQix1REFBYyxDQUFDYSxPQUFPRztBQUMvQiIsInNvdXJjZXMiOlsid2VicGFjazovL25vdGUtYXBwLWJhY2tlbmQvLi9saWIvYXV0aC50cz9iZjdlIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBqd3QgZnJvbSAnanNvbndlYnRva2VuJ1xyXG5pbXBvcnQgYmNyeXB0IGZyb20gJ2JjcnlwdGpzJ1xyXG5cclxuY29uc3QgSldUX1NFQ1JFVCA9IHByb2Nlc3MuZW52LkpXVF9TRUNSRVQgfHwgJ2Rldi1zZWNyZXQtY2hhbmdlLW1lJ1xyXG5jb25zdCBKV1RfRVhQSVJFUyA9IHByb2Nlc3MuZW52LkpXVF9FWFBJUkVTIHx8ICc3ZCdcclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBzaWduSnd0KHBheWxvYWQ6IG9iamVjdCkge1xyXG4gIHJldHVybiBqd3Quc2lnbihwYXlsb2FkLCBKV1RfU0VDUkVULCB7IGV4cGlyZXNJbjogSldUX0VYUElSRVMgfSlcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIHZlcmlmeUp3dDxUID0gYW55Pih0b2tlbjogc3RyaW5nKTogVCB7XHJcbiAgcmV0dXJuIGp3dC52ZXJpZnkodG9rZW4sIEpXVF9TRUNSRVQpIGFzIFRcclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGhhc2hQYXNzd29yZChwbGFpbjogc3RyaW5nKSB7XHJcbiAgY29uc3Qgc2FsdCA9IGF3YWl0IGJjcnlwdC5nZW5TYWx0KDEwKVxyXG4gIHJldHVybiBiY3J5cHQuaGFzaChwbGFpbiwgc2FsdClcclxufVxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNvbXBhcmVQYXNzd29yZChwbGFpbjogc3RyaW5nLCBoYXNoOiBzdHJpbmcpIHtcclxuICByZXR1cm4gYmNyeXB0LmNvbXBhcmUocGxhaW4sIGhhc2gpXHJcbn1cclxuXHJcblxyXG4iXSwibmFtZXMiOlsiand0IiwiYmNyeXB0IiwiSldUX1NFQ1JFVCIsInByb2Nlc3MiLCJlbnYiLCJKV1RfRVhQSVJFUyIsInNpZ25Kd3QiLCJwYXlsb2FkIiwic2lnbiIsImV4cGlyZXNJbiIsInZlcmlmeUp3dCIsInRva2VuIiwidmVyaWZ5IiwiaGFzaFBhc3N3b3JkIiwicGxhaW4iLCJzYWx0IiwiZ2VuU2FsdCIsImhhc2giLCJjb21wYXJlUGFzc3dvcmQiLCJjb21wYXJlIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./lib/auth.ts\n");

/***/ }),

/***/ "(rsc)/./lib/mongo.ts":
/*!**********************!*\
  !*** ./lib/mongo.ts ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   getDb: () => (/* binding */ getDb)\n/* harmony export */ });\n/* harmony import */ var mongodb__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! mongodb */ \"mongodb\");\n/* harmony import */ var mongodb__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(mongodb__WEBPACK_IMPORTED_MODULE_0__);\n\nlet client = null;\nlet db = null;\nasync function getDb() {\n    if (db) return db;\n    const uri = process.env.MONGODB_URI;\n    const dbName = process.env.MONGODB_DB;\n    if (!uri || !dbName) throw new Error(\"Missing MONGODB_URI or MONGODB_DB\");\n    client = client ?? new mongodb__WEBPACK_IMPORTED_MODULE_0__.MongoClient(uri);\n    if (!client.topology?.isConnected()) {\n        await client.connect();\n    }\n    db = client.db(dbName);\n    return db;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvbW9uZ28udHMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQXlDO0FBRXpDLElBQUlDLFNBQTZCO0FBQ2pDLElBQUlDLEtBQWdCO0FBRWIsZUFBZUM7SUFDcEIsSUFBSUQsSUFBSSxPQUFPQTtJQUVmLE1BQU1FLE1BQU1DLFFBQVFDLEdBQUcsQ0FBQ0MsV0FBVztJQUNuQyxNQUFNQyxTQUFTSCxRQUFRQyxHQUFHLENBQUNHLFVBQVU7SUFDckMsSUFBSSxDQUFDTCxPQUFPLENBQUNJLFFBQVEsTUFBTSxJQUFJRSxNQUFNO0lBRXJDVCxTQUFTQSxVQUFVLElBQUlELGdEQUFXQSxDQUFDSTtJQUNuQyxJQUFJLENBQUNILE9BQU9VLFFBQVEsRUFBRUMsZUFBZTtRQUNuQyxNQUFNWCxPQUFPWSxPQUFPO0lBQ3RCO0lBQ0FYLEtBQUtELE9BQU9DLEVBQUUsQ0FBQ007SUFDZixPQUFPTjtBQUNUIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vbm90ZS1hcHAtYmFja2VuZC8uL2xpYi9tb25nby50cz81N2ZlIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE1vbmdvQ2xpZW50LCBEYiB9IGZyb20gJ21vbmdvZGInXHJcblxyXG5sZXQgY2xpZW50OiBNb25nb0NsaWVudCB8IG51bGwgPSBudWxsXHJcbmxldCBkYjogRGIgfCBudWxsID0gbnVsbFxyXG5cclxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldERiKCk6IFByb21pc2U8RGI+IHtcclxuICBpZiAoZGIpIHJldHVybiBkYlxyXG5cclxuICBjb25zdCB1cmkgPSBwcm9jZXNzLmVudi5NT05HT0RCX1VSSVxyXG4gIGNvbnN0IGRiTmFtZSA9IHByb2Nlc3MuZW52Lk1PTkdPREJfREJcclxuICBpZiAoIXVyaSB8fCAhZGJOYW1lKSB0aHJvdyBuZXcgRXJyb3IoJ01pc3NpbmcgTU9OR09EQl9VUkkgb3IgTU9OR09EQl9EQicpXHJcblxyXG4gIGNsaWVudCA9IGNsaWVudCA/PyBuZXcgTW9uZ29DbGllbnQodXJpKVxyXG4gIGlmICghY2xpZW50LnRvcG9sb2d5Py5pc0Nvbm5lY3RlZCgpKSB7XHJcbiAgICBhd2FpdCBjbGllbnQuY29ubmVjdCgpXHJcbiAgfVxyXG4gIGRiID0gY2xpZW50LmRiKGRiTmFtZSlcclxuICByZXR1cm4gZGJcclxufVxyXG5cclxuXHJcbiJdLCJuYW1lcyI6WyJNb25nb0NsaWVudCIsImNsaWVudCIsImRiIiwiZ2V0RGIiLCJ1cmkiLCJwcm9jZXNzIiwiZW52IiwiTU9OR09EQl9VUkkiLCJkYk5hbWUiLCJNT05HT0RCX0RCIiwiRXJyb3IiLCJ0b3BvbG9neSIsImlzQ29ubmVjdGVkIiwiY29ubmVjdCJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./lib/mongo.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/semver","vendor-chunks/bcryptjs","vendor-chunks/jsonwebtoken","vendor-chunks/lodash.includes","vendor-chunks/jws","vendor-chunks/lodash.once","vendor-chunks/jwa","vendor-chunks/lodash.isinteger","vendor-chunks/ecdsa-sig-formatter","vendor-chunks/lodash.isplainobject","vendor-chunks/ms","vendor-chunks/lodash.isstring","vendor-chunks/lodash.isnumber","vendor-chunks/lodash.isboolean","vendor-chunks/safe-buffer","vendor-chunks/buffer-equal-constant-time"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fnotes%2F%5Bid%5D%2Froute&page=%2Fapi%2Fnotes%2F%5Bid%5D%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fnotes%2F%5Bid%5D%2Froute.ts&appDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();