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
exports.id = "app/api/notes/route";
exports.ids = ["app/api/notes/route"];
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

/***/ "(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fnotes%2Froute&page=%2Fapi%2Fnotes%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fnotes%2Froute.ts&appDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fnotes%2Froute&page=%2Fapi%2Fnotes%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fnotes%2Froute.ts&appDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D! ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   originalPathname: () => (/* binding */ originalPathname),\n/* harmony export */   patchFetch: () => (/* binding */ patchFetch),\n/* harmony export */   requestAsyncStorage: () => (/* binding */ requestAsyncStorage),\n/* harmony export */   routeModule: () => (/* binding */ routeModule),\n/* harmony export */   serverHooks: () => (/* binding */ serverHooks),\n/* harmony export */   staticGenerationAsyncStorage: () => (/* binding */ staticGenerationAsyncStorage)\n/* harmony export */ });\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/dist/server/future/route-modules/app-route/module.compiled */ \"(rsc)/./node_modules/next/dist/server/future/route-modules/app-route/module.compiled.js\");\n/* harmony import */ var next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/dist/server/future/route-kind */ \"(rsc)/./node_modules/next/dist/server/future/route-kind.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/dist/server/lib/patch-fetch */ \"(rsc)/./node_modules/next/dist/server/lib/patch-fetch.js\");\n/* harmony import */ var next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var D_Expoler_Project_note_app_backend_app_api_notes_route_ts__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/api/notes/route.ts */ \"(rsc)/./app/api/notes/route.ts\");\n\n\n\n\n// We inject the nextConfigOutput here so that we can use them in the route\n// module.\nconst nextConfigOutput = \"\"\nconst routeModule = new next_dist_server_future_route_modules_app_route_module_compiled__WEBPACK_IMPORTED_MODULE_0__.AppRouteRouteModule({\n    definition: {\n        kind: next_dist_server_future_route_kind__WEBPACK_IMPORTED_MODULE_1__.RouteKind.APP_ROUTE,\n        page: \"/api/notes/route\",\n        pathname: \"/api/notes\",\n        filename: \"route\",\n        bundlePath: \"app/api/notes/route\"\n    },\n    resolvedPagePath: \"D:\\\\Expoler\\\\Project\\\\note-app\\\\backend\\\\app\\\\api\\\\notes\\\\route.ts\",\n    nextConfigOutput,\n    userland: D_Expoler_Project_note_app_backend_app_api_notes_route_ts__WEBPACK_IMPORTED_MODULE_3__\n});\n// Pull out the exports that we need to expose from the module. This should\n// be eliminated when we've moved the other routes to the new format. These\n// are used to hook into the route.\nconst { requestAsyncStorage, staticGenerationAsyncStorage, serverHooks } = routeModule;\nconst originalPathname = \"/api/notes/route\";\nfunction patchFetch() {\n    return (0,next_dist_server_lib_patch_fetch__WEBPACK_IMPORTED_MODULE_2__.patchFetch)({\n        serverHooks,\n        staticGenerationAsyncStorage\n    });\n}\n\n\n//# sourceMappingURL=app-route.js.map//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9ub2RlX21vZHVsZXMvbmV4dC9kaXN0L2J1aWxkL3dlYnBhY2svbG9hZGVycy9uZXh0LWFwcC1sb2FkZXIuanM/bmFtZT1hcHAlMkZhcGklMkZub3RlcyUyRnJvdXRlJnBhZ2U9JTJGYXBpJTJGbm90ZXMlMkZyb3V0ZSZhcHBQYXRocz0mcGFnZVBhdGg9cHJpdmF0ZS1uZXh0LWFwcC1kaXIlMkZhcGklMkZub3RlcyUyRnJvdXRlLnRzJmFwcERpcj1EJTNBJTVDRXhwb2xlciU1Q1Byb2plY3QlNUNub3RlLWFwcCU1Q2JhY2tlbmQlNUNhcHAmcGFnZUV4dGVuc2lvbnM9dHN4JnBhZ2VFeHRlbnNpb25zPXRzJnBhZ2VFeHRlbnNpb25zPWpzeCZwYWdlRXh0ZW5zaW9ucz1qcyZyb290RGlyPUQlM0ElNUNFeHBvbGVyJTVDUHJvamVjdCU1Q25vdGUtYXBwJTVDYmFja2VuZCZpc0Rldj10cnVlJnRzY29uZmlnUGF0aD10c2NvbmZpZy5qc29uJmJhc2VQYXRoPSZhc3NldFByZWZpeD0mbmV4dENvbmZpZ091dHB1dD0mcHJlZmVycmVkUmVnaW9uPSZtaWRkbGV3YXJlQ29uZmlnPWUzMCUzRCEiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7O0FBQXNHO0FBQ3ZDO0FBQ2M7QUFDa0I7QUFDL0Y7QUFDQTtBQUNBO0FBQ0Esd0JBQXdCLGdIQUFtQjtBQUMzQztBQUNBLGNBQWMseUVBQVM7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLO0FBQ0w7QUFDQTtBQUNBLFlBQVk7QUFDWixDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0EsUUFBUSxpRUFBaUU7QUFDekU7QUFDQTtBQUNBLFdBQVcsNEVBQVc7QUFDdEI7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUN1SDs7QUFFdkgiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9ub3RlLWFwcC1iYWNrZW5kLz82OGJkIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IEFwcFJvdXRlUm91dGVNb2R1bGUgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUtbW9kdWxlcy9hcHAtcm91dGUvbW9kdWxlLmNvbXBpbGVkXCI7XG5pbXBvcnQgeyBSb3V0ZUtpbmQgfSBmcm9tIFwibmV4dC9kaXN0L3NlcnZlci9mdXR1cmUvcm91dGUta2luZFwiO1xuaW1wb3J0IHsgcGF0Y2hGZXRjaCBhcyBfcGF0Y2hGZXRjaCB9IGZyb20gXCJuZXh0L2Rpc3Qvc2VydmVyL2xpYi9wYXRjaC1mZXRjaFwiO1xuaW1wb3J0ICogYXMgdXNlcmxhbmQgZnJvbSBcIkQ6XFxcXEV4cG9sZXJcXFxcUHJvamVjdFxcXFxub3RlLWFwcFxcXFxiYWNrZW5kXFxcXGFwcFxcXFxhcGlcXFxcbm90ZXNcXFxccm91dGUudHNcIjtcbi8vIFdlIGluamVjdCB0aGUgbmV4dENvbmZpZ091dHB1dCBoZXJlIHNvIHRoYXQgd2UgY2FuIHVzZSB0aGVtIGluIHRoZSByb3V0ZVxuLy8gbW9kdWxlLlxuY29uc3QgbmV4dENvbmZpZ091dHB1dCA9IFwiXCJcbmNvbnN0IHJvdXRlTW9kdWxlID0gbmV3IEFwcFJvdXRlUm91dGVNb2R1bGUoe1xuICAgIGRlZmluaXRpb246IHtcbiAgICAgICAga2luZDogUm91dGVLaW5kLkFQUF9ST1VURSxcbiAgICAgICAgcGFnZTogXCIvYXBpL25vdGVzL3JvdXRlXCIsXG4gICAgICAgIHBhdGhuYW1lOiBcIi9hcGkvbm90ZXNcIixcbiAgICAgICAgZmlsZW5hbWU6IFwicm91dGVcIixcbiAgICAgICAgYnVuZGxlUGF0aDogXCJhcHAvYXBpL25vdGVzL3JvdXRlXCJcbiAgICB9LFxuICAgIHJlc29sdmVkUGFnZVBhdGg6IFwiRDpcXFxcRXhwb2xlclxcXFxQcm9qZWN0XFxcXG5vdGUtYXBwXFxcXGJhY2tlbmRcXFxcYXBwXFxcXGFwaVxcXFxub3Rlc1xcXFxyb3V0ZS50c1wiLFxuICAgIG5leHRDb25maWdPdXRwdXQsXG4gICAgdXNlcmxhbmRcbn0pO1xuLy8gUHVsbCBvdXQgdGhlIGV4cG9ydHMgdGhhdCB3ZSBuZWVkIHRvIGV4cG9zZSBmcm9tIHRoZSBtb2R1bGUuIFRoaXMgc2hvdWxkXG4vLyBiZSBlbGltaW5hdGVkIHdoZW4gd2UndmUgbW92ZWQgdGhlIG90aGVyIHJvdXRlcyB0byB0aGUgbmV3IGZvcm1hdC4gVGhlc2Vcbi8vIGFyZSB1c2VkIHRvIGhvb2sgaW50byB0aGUgcm91dGUuXG5jb25zdCB7IHJlcXVlc3RBc3luY1N0b3JhZ2UsIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2UsIHNlcnZlckhvb2tzIH0gPSByb3V0ZU1vZHVsZTtcbmNvbnN0IG9yaWdpbmFsUGF0aG5hbWUgPSBcIi9hcGkvbm90ZXMvcm91dGVcIjtcbmZ1bmN0aW9uIHBhdGNoRmV0Y2goKSB7XG4gICAgcmV0dXJuIF9wYXRjaEZldGNoKHtcbiAgICAgICAgc2VydmVySG9va3MsXG4gICAgICAgIHN0YXRpY0dlbmVyYXRpb25Bc3luY1N0b3JhZ2VcbiAgICB9KTtcbn1cbmV4cG9ydCB7IHJvdXRlTW9kdWxlLCByZXF1ZXN0QXN5bmNTdG9yYWdlLCBzdGF0aWNHZW5lcmF0aW9uQXN5bmNTdG9yYWdlLCBzZXJ2ZXJIb29rcywgb3JpZ2luYWxQYXRobmFtZSwgcGF0Y2hGZXRjaCwgIH07XG5cbi8vIyBzb3VyY2VNYXBwaW5nVVJMPWFwcC1yb3V0ZS5qcy5tYXAiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fnotes%2Froute&page=%2Fapi%2Fnotes%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fnotes%2Froute.ts&appDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!\n");

/***/ }),

/***/ "(rsc)/./app/api/notes/route.ts":
/*!********************************!*\
  !*** ./app/api/notes/route.ts ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   GET: () => (/* binding */ GET),\n/* harmony export */   POST: () => (/* binding */ POST)\n/* harmony export */ });\n/* harmony import */ var next_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! next/server */ \"(rsc)/./node_modules/next/dist/api/server.js\");\n/* harmony import */ var next_headers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! next/headers */ \"(rsc)/./node_modules/next/dist/api/headers.js\");\n/* harmony import */ var _lib_mongo__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../lib/mongo */ \"(rsc)/./lib/mongo.ts\");\n/* harmony import */ var _lib_auth__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../lib/auth */ \"(rsc)/./lib/auth.ts\");\n\n\n\n\nasync function GET() {\n    const jar = (0,next_headers__WEBPACK_IMPORTED_MODULE_1__.cookies)();\n    const token = jar.get(\"token\")?.value;\n    if (!token) return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        message: \"unauthorized\"\n    }, {\n        status: 401\n    });\n    const payload = (0,_lib_auth__WEBPACK_IMPORTED_MODULE_3__.verifyJwt)(token);\n    const db = await (0,_lib_mongo__WEBPACK_IMPORTED_MODULE_2__.getDb)();\n    const notes = await db.collection(\"notes\").find({\n        userId: payload.sub\n    }).sort({\n        _id: -1\n    }).toArray();\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json(notes);\n}\nasync function POST(req) {\n    const jar = (0,next_headers__WEBPACK_IMPORTED_MODULE_1__.cookies)();\n    const token = jar.get(\"token\")?.value;\n    if (!token) return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        message: \"unauthorized\"\n    }, {\n        status: 401\n    });\n    const payload = (0,_lib_auth__WEBPACK_IMPORTED_MODULE_3__.verifyJwt)(token);\n    const { title, content } = await req.json();\n    if (!title || !content) return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        message: \"title and content required\"\n    }, {\n        status: 400\n    });\n    const db = await (0,_lib_mongo__WEBPACK_IMPORTED_MODULE_2__.getDb)();\n    const now = new Date();\n    const doc = {\n        userId: payload.sub,\n        title,\n        content,\n        createdAt: now,\n        updatedAt: now\n    };\n    const result = await db.collection(\"notes\").insertOne(doc);\n    return next_server__WEBPACK_IMPORTED_MODULE_0__.NextResponse.json({\n        _id: result.insertedId,\n        ...doc\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9hcHAvYXBpL25vdGVzL3JvdXRlLnRzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUEwQztBQUNKO0FBQ0k7QUFDRztBQUV0QyxlQUFlSTtJQUNwQixNQUFNQyxNQUFNSixxREFBT0E7SUFDbkIsTUFBTUssUUFBUUQsSUFBSUUsR0FBRyxDQUFDLFVBQVVDO0lBQ2hDLElBQUksQ0FBQ0YsT0FBTyxPQUFPTixxREFBWUEsQ0FBQ1MsSUFBSSxDQUFDO1FBQUVDLFNBQVM7SUFBZSxHQUFHO1FBQUVDLFFBQVE7SUFBSTtJQUNoRixNQUFNQyxVQUFVVCxvREFBU0EsQ0FBa0JHO0lBRTNDLE1BQU1PLEtBQUssTUFBTVgsaURBQUtBO0lBQ3RCLE1BQU1ZLFFBQVEsTUFBTUQsR0FBR0UsVUFBVSxDQUFDLFNBQVNDLElBQUksQ0FBQztRQUFFQyxRQUFRTCxRQUFRTSxHQUFHO0lBQUMsR0FBR0MsSUFBSSxDQUFDO1FBQUVDLEtBQUssQ0FBQztJQUFFLEdBQUdDLE9BQU87SUFDbEcsT0FBT3JCLHFEQUFZQSxDQUFDUyxJQUFJLENBQUNLO0FBQzNCO0FBRU8sZUFBZVEsS0FBS0MsR0FBWTtJQUNyQyxNQUFNbEIsTUFBTUoscURBQU9BO0lBQ25CLE1BQU1LLFFBQVFELElBQUlFLEdBQUcsQ0FBQyxVQUFVQztJQUNoQyxJQUFJLENBQUNGLE9BQU8sT0FBT04scURBQVlBLENBQUNTLElBQUksQ0FBQztRQUFFQyxTQUFTO0lBQWUsR0FBRztRQUFFQyxRQUFRO0lBQUk7SUFDaEYsTUFBTUMsVUFBVVQsb0RBQVNBLENBQWtCRztJQUUzQyxNQUFNLEVBQUVrQixLQUFLLEVBQUVDLE9BQU8sRUFBRSxHQUFHLE1BQU1GLElBQUlkLElBQUk7SUFDekMsSUFBSSxDQUFDZSxTQUFTLENBQUNDLFNBQVMsT0FBT3pCLHFEQUFZQSxDQUFDUyxJQUFJLENBQUM7UUFBRUMsU0FBUztJQUE2QixHQUFHO1FBQUVDLFFBQVE7SUFBSTtJQUMxRyxNQUFNRSxLQUFLLE1BQU1YLGlEQUFLQTtJQUN0QixNQUFNd0IsTUFBTSxJQUFJQztJQUNoQixNQUFNQyxNQUFNO1FBQUVYLFFBQVFMLFFBQVFNLEdBQUc7UUFBRU07UUFBT0M7UUFBU0ksV0FBV0g7UUFBS0ksV0FBV0o7SUFBSTtJQUNsRixNQUFNSyxTQUFTLE1BQU1sQixHQUFHRSxVQUFVLENBQUMsU0FBU2lCLFNBQVMsQ0FBQ0o7SUFDdEQsT0FBTzVCLHFEQUFZQSxDQUFDUyxJQUFJLENBQUM7UUFBRVcsS0FBS1csT0FBT0UsVUFBVTtRQUFFLEdBQUdMLEdBQUc7SUFBQztBQUM1RCIsInNvdXJjZXMiOlsid2VicGFjazovL25vdGUtYXBwLWJhY2tlbmQvLi9hcHAvYXBpL25vdGVzL3JvdXRlLnRzPzdmOWQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgTmV4dFJlc3BvbnNlIH0gZnJvbSAnbmV4dC9zZXJ2ZXInXG5pbXBvcnQgeyBjb29raWVzIH0gZnJvbSAnbmV4dC9oZWFkZXJzJ1xuaW1wb3J0IHsgZ2V0RGIgfSBmcm9tICcuLi8uLi8uLi9saWIvbW9uZ28nXG5pbXBvcnQgeyB2ZXJpZnlKd3QgfSBmcm9tICcuLi8uLi8uLi9saWIvYXV0aCdcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIEdFVCgpIHtcbiAgY29uc3QgamFyID0gY29va2llcygpXG4gIGNvbnN0IHRva2VuID0gamFyLmdldCgndG9rZW4nKT8udmFsdWVcbiAgaWYgKCF0b2tlbikgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogJ3VuYXV0aG9yaXplZCcgfSwgeyBzdGF0dXM6IDQwMSB9KVxuICBjb25zdCBwYXlsb2FkID0gdmVyaWZ5Snd0PHsgc3ViOiBzdHJpbmcgfT4odG9rZW4pXG5cbiAgY29uc3QgZGIgPSBhd2FpdCBnZXREYigpXG4gIGNvbnN0IG5vdGVzID0gYXdhaXQgZGIuY29sbGVjdGlvbignbm90ZXMnKS5maW5kKHsgdXNlcklkOiBwYXlsb2FkLnN1YiB9KS5zb3J0KHsgX2lkOiAtMSB9KS50b0FycmF5KClcbiAgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKG5vdGVzKVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gUE9TVChyZXE6IFJlcXVlc3QpIHtcbiAgY29uc3QgamFyID0gY29va2llcygpXG4gIGNvbnN0IHRva2VuID0gamFyLmdldCgndG9rZW4nKT8udmFsdWVcbiAgaWYgKCF0b2tlbikgcmV0dXJuIE5leHRSZXNwb25zZS5qc29uKHsgbWVzc2FnZTogJ3VuYXV0aG9yaXplZCcgfSwgeyBzdGF0dXM6IDQwMSB9KVxuICBjb25zdCBwYXlsb2FkID0gdmVyaWZ5Snd0PHsgc3ViOiBzdHJpbmcgfT4odG9rZW4pXG5cbiAgY29uc3QgeyB0aXRsZSwgY29udGVudCB9ID0gYXdhaXQgcmVxLmpzb24oKVxuICBpZiAoIXRpdGxlIHx8ICFjb250ZW50KSByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBtZXNzYWdlOiAndGl0bGUgYW5kIGNvbnRlbnQgcmVxdWlyZWQnIH0sIHsgc3RhdHVzOiA0MDAgfSlcbiAgY29uc3QgZGIgPSBhd2FpdCBnZXREYigpXG4gIGNvbnN0IG5vdyA9IG5ldyBEYXRlKClcbiAgY29uc3QgZG9jID0geyB1c2VySWQ6IHBheWxvYWQuc3ViLCB0aXRsZSwgY29udGVudCwgY3JlYXRlZEF0OiBub3csIHVwZGF0ZWRBdDogbm93IH1cbiAgY29uc3QgcmVzdWx0ID0gYXdhaXQgZGIuY29sbGVjdGlvbignbm90ZXMnKS5pbnNlcnRPbmUoZG9jKVxuICByZXR1cm4gTmV4dFJlc3BvbnNlLmpzb24oeyBfaWQ6IHJlc3VsdC5pbnNlcnRlZElkLCAuLi5kb2MgfSlcbn1cblxuXG4iXSwibmFtZXMiOlsiTmV4dFJlc3BvbnNlIiwiY29va2llcyIsImdldERiIiwidmVyaWZ5Snd0IiwiR0VUIiwiamFyIiwidG9rZW4iLCJnZXQiLCJ2YWx1ZSIsImpzb24iLCJtZXNzYWdlIiwic3RhdHVzIiwicGF5bG9hZCIsImRiIiwibm90ZXMiLCJjb2xsZWN0aW9uIiwiZmluZCIsInVzZXJJZCIsInN1YiIsInNvcnQiLCJfaWQiLCJ0b0FycmF5IiwiUE9TVCIsInJlcSIsInRpdGxlIiwiY29udGVudCIsIm5vdyIsIkRhdGUiLCJkb2MiLCJjcmVhdGVkQXQiLCJ1cGRhdGVkQXQiLCJyZXN1bHQiLCJpbnNlcnRPbmUiLCJpbnNlcnRlZElkIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(rsc)/./app/api/notes/route.ts\n");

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
var __webpack_require__ = require("../../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/semver","vendor-chunks/bcryptjs","vendor-chunks/jsonwebtoken","vendor-chunks/lodash.includes","vendor-chunks/jws","vendor-chunks/lodash.once","vendor-chunks/jwa","vendor-chunks/lodash.isinteger","vendor-chunks/ecdsa-sig-formatter","vendor-chunks/lodash.isplainobject","vendor-chunks/ms","vendor-chunks/lodash.isstring","vendor-chunks/lodash.isnumber","vendor-chunks/lodash.isboolean","vendor-chunks/safe-buffer","vendor-chunks/buffer-equal-constant-time"], () => (__webpack_exec__("(rsc)/./node_modules/next/dist/build/webpack/loaders/next-app-loader.js?name=app%2Fapi%2Fnotes%2Froute&page=%2Fapi%2Fnotes%2Froute&appPaths=&pagePath=private-next-app-dir%2Fapi%2Fnotes%2Froute.ts&appDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend%5Capp&pageExtensions=tsx&pageExtensions=ts&pageExtensions=jsx&pageExtensions=js&rootDir=D%3A%5CExpoler%5CProject%5Cnote-app%5Cbackend&isDev=true&tsconfigPath=tsconfig.json&basePath=&assetPrefix=&nextConfigOutput=&preferredRegion=&middlewareConfig=e30%3D!")));
module.exports = __webpack_exports__;

})();