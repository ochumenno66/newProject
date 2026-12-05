/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./index.js"
/*!******************!*\
  !*** ./index.js ***!
  \******************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_timer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/timer */ \"./modules/timer.js\");\n/* harmony import */ var _modules_menu__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/menu */ \"./modules/menu.js\");\n/* harmony import */ var _modules_modal__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/modal */ \"./modules/modal.js\");\n/* harmony import */ var _modules_calc__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/calc */ \"./modules/calc.js\");\n/* harmony import */ var _modules_validation__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/validation */ \"./modules/validation.js\");\n/* harmony import */ var _modules_tabs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/tabs */ \"./modules/tabs.js\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n(0,_modules_timer__WEBPACK_IMPORTED_MODULE_0__[\"default\"])('31 December 2026');\r\n(0,_modules_menu__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\r\n(0,_modules_modal__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\r\n(0,_modules_calc__WEBPACK_IMPORTED_MODULE_3__[\"default\"])();\r\n(0,_modules_validation__WEBPACK_IMPORTED_MODULE_4__[\"default\"])();\r\n(0,_modules_tabs__WEBPACK_IMPORTED_MODULE_5__[\"default\"])();\r\n\n\n//# sourceURL=webpack:///./index.js?\n}");

/***/ },

/***/ "./modules/calc.js"
/*!*************************!*\
  !*** ./modules/calc.js ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst calc = () => {\r\n  const calcSquare = document.querySelector('.calc-square');\r\n  const calcCount = document.querySelector('.calc-count');\r\n  const calcDay = document.querySelector('.calc-day');\r\n  const select = document.querySelector('.calc-type');\r\n\r\n  const inputs = [calcSquare, calcCount, calcDay];\r\n\r\n  inputs.forEach((input) => {\r\n    input.addEventListener('input', (e) => {\r\n      e.target.value = e.target.value.replace(/\\D+/g, '');\r\n    });\r\n  });\r\n\r\n  select.addEventListener('change', (e) => {\r\n    //console.log(e.target.value);\r\n  });\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (calc);\r\n\n\n//# sourceURL=webpack:///./modules/calc.js?\n}");

/***/ },

/***/ "./modules/menu.js"
/*!*************************!*\
  !*** ./modules/menu.js ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst menu = () => {\r\n  const menu = document.querySelector('menu');\r\n  const main = document.querySelector('main');\r\n\r\n  let idAnimation;\r\n\r\n  //бургер\r\n  const handleMenu = () => {\r\n    menu.classList.toggle('active-menu');\r\n  };\r\n\r\n  //скролл по странице\r\n  const smoothScroll = (targetBlock) => {\r\n    const startPosition = window.scrollY;\r\n    const targetPosition =\r\n      targetBlock.getBoundingClientRect().top + window.scrollY;\r\n    const distance = targetPosition - startPosition;\r\n    let progress = 0;\r\n\r\n    const animate = () => {\r\n      progress += 0.01;\r\n      const currentPosition = distance * progress + startPosition;\r\n      window.scrollTo(0, currentPosition);\r\n\r\n      if (progress >= 1) {\r\n        cancelAnimationFrame(idAnimation);\r\n      } else {\r\n        idAnimation = requestAnimationFrame(animate);\r\n      }\r\n    };\r\n    idAnimation = requestAnimationFrame(animate);\r\n  };\r\n\r\n  const toggleMenu = () => {\r\n    document.addEventListener('click', (e) => {\r\n      //обработчики все\r\n      if (e.target.closest('.menu')) {\r\n        handleMenu();\r\n        return;\r\n      }\r\n\r\n      if (e.target.closest('.close-btn')) {\r\n        e.preventDefault();\r\n        handleMenu();\r\n        return;\r\n      }\r\n\r\n      const menuItem = e.target.closest('menu ul>li>a');\r\n\r\n      if (menuItem) {\r\n        e.preventDefault();\r\n        const targetBlock = document.querySelector(\r\n          menuItem.getAttribute('href'),\r\n        );\r\n        handleMenu();\r\n        smoothScroll(targetBlock);\r\n        return;\r\n      }\r\n\r\n      const scrollBtn = e.target.closest('main a[href=\"#service-block\"]');\r\n      if (scrollBtn) {\r\n        e.preventDefault();\r\n        const scrollBlock = document.querySelector(\r\n          scrollBtn.getAttribute('href'),\r\n        );\r\n        smoothScroll(scrollBlock);\r\n      }\r\n\r\n      if (!e.target.closest('menu') && menu.classList.contains('active-menu')) {\r\n        menu.classList.remove('active-menu');\r\n      }\r\n    });\r\n  };\r\n\r\n  toggleMenu();\r\n\r\n  // открытие и прокрутка\r\n  /*main.addEventListener('click', (e) => {\r\n    if (e.target.closest('.menu')) {\r\n      handleMenu();\r\n      return;\r\n    }\r\n\r\n    const scrollBtn = e.target.closest('a[href=\"#service-block\"]');\r\n    if (scrollBtn) {\r\n      const scrollBlock = document.querySelector(\r\n        scrollBtn.getAttribute('href'),\r\n      );\r\n      smoothScroll(scrollBlock);\r\n    }\r\n\r\n    if (!e.target.closest('menu') && menu.classList.contains('active-menu')) {\r\n      menu.classList.remove('active-menu');\r\n    }\r\n  });*/\r\n\r\n  //закрытие меню и прокрутка\r\n  /* menu.addEventListener('click', (e) => {\r\n    if (e.target.closest('.close-btn')) {\r\n      handleMenu();\r\n      return;\r\n    }\r\n\r\n    const menuItem = e.target.closest('ul>li>a');\r\n\r\n    if (menuItem) {\r\n      const targetBlock = document.querySelector(menuItem.getAttribute('href'));\r\n      handleMenu();\r\n      smoothScroll(targetBlock);\r\n    }\r\n  });*/\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (menu);\r\n\n\n//# sourceURL=webpack:///./modules/menu.js?\n}");

/***/ },

/***/ "./modules/modal.js"
/*!**************************!*\
  !*** ./modules/modal.js ***!
  \**************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst modal = () => {\r\n  const bottons = document.querySelectorAll('.popup-btn');\r\n  const modal = document.querySelector('.popup');\r\n  const popupClose = modal.querySelector('.popup-close');\r\n  const popupContent = modal.querySelector('.popup-content');\r\n\r\n  let progress = 0;\r\n  let idAnimation;\r\n\r\n  const animate = () => {\r\n    progress += 0.05;\r\n    popupContent.style.opacity = progress;\r\n    popupContent.style.transform = `scale(${0.8 + 0.2 * progress})`;\r\n    idAnimation = requestAnimationFrame(animate);\r\n\r\n    if (progress >= 1) {\r\n      cancelAnimationFrame(idAnimation);\r\n    }\r\n  };\r\n\r\n  bottons.forEach((btn) => {\r\n    btn.addEventListener('click', () => {\r\n      if (window.innerWidth < 768) {\r\n        modal.style.display = 'block';\r\n        return;\r\n      } else {\r\n        modal.style.display = 'block';\r\n        popupContent.style.opacity = 0;\r\n        popupContent.style.transform = `scale(0.8)`;\r\n        progress = 0;\r\n        idAnimation = requestAnimationFrame(animate);\r\n      }\r\n    });\r\n  });\r\n\r\n  modal.addEventListener('click', (e) => {\r\n    if (\r\n      !e.target.closest('.popup-content') ||\r\n      e.target.classList.contains('popup-close')\r\n    ) {\r\n      modal.style.display = 'none';\r\n    }\r\n  });\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (modal);\r\n\n\n//# sourceURL=webpack:///./modules/modal.js?\n}");

/***/ },

/***/ "./modules/tabs.js"
/*!*************************!*\
  !*** ./modules/tabs.js ***!
  \*************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst tabs = () => {\r\n  const tabPanel = document.querySelector('.service-header');\r\n  const tabs = document.querySelectorAll('.service-header-tab');\r\n  const tabContent = document.querySelectorAll('.service-tab');\r\n\r\n  tabPanel.addEventListener('click', (e) => {\r\n    if (e.target.closest('.service-header-tab')) {\r\n      const tabBtn = e.target.closest('.service-header-tab');\r\n      tabs.forEach((tab, index) => {\r\n        if (tab === tabBtn) {\r\n          tab.classList.add('active');\r\n          tabContent[index].classList.remove('d-none');\r\n        } else {\r\n          tab.classList.remove('active');\r\n          tabContent[index].classList.add('d-none');\r\n        }\r\n      });\r\n    }\r\n  });\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (tabs);\r\n\n\n//# sourceURL=webpack:///./modules/tabs.js?\n}");

/***/ },

/***/ "./modules/timer.js"
/*!**************************!*\
  !*** ./modules/timer.js ***!
  \**************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst timer = (deadline) => {\r\n  const timerHours = document.getElementById('timer-hours');\r\n  const timerMinutes = document.getElementById('timer-minutes');\r\n  const timerSeconds = document.getElementById('timer-seconds');\r\n\r\n  let idInterval;\r\n\r\n  const getTimeRemaining = () => {\r\n    let dateStop = new Date(deadline).getTime();\r\n    let dateNow = new Date().getTime();\r\n    let timeRemaining = Math.max(0, (dateStop - dateNow) / 1000);\r\n\r\n    let hours = Math.floor(timeRemaining / 60 / 60);\r\n    let minutes = Math.floor((timeRemaining / 60) % 60);\r\n    let seconds = Math.floor(timeRemaining % 60);\r\n\r\n    return {\r\n      timeRemaining,\r\n      hours,\r\n      minutes,\r\n      seconds,\r\n    };\r\n  };\r\n\r\n  const updateClock = () => {\r\n    //console.log('updateClock вызвана');\r\n    let getTime = getTimeRemaining();\r\n\r\n    if (getTime.hours < 10) {\r\n      timerHours.textContent = '0' + getTime.hours;\r\n    } else {\r\n      timerHours.textContent = getTime.hours;\r\n    }\r\n\r\n    if (getTime.minutes < 10) {\r\n      timerMinutes.textContent = '0' + getTime.minutes;\r\n    } else {\r\n      timerMinutes.textContent = getTime.minutes;\r\n    }\r\n\r\n    if (getTime.seconds < 10) {\r\n      timerSeconds.textContent = '0' + getTime.seconds;\r\n    } else {\r\n      timerSeconds.textContent = getTime.seconds;\r\n    }\r\n\r\n    if (getTime.timeRemaining <= 0) {\r\n      clearInterval(idInterval);\r\n    }\r\n  };\r\n\r\n  idInterval = setInterval(updateClock, 1000);\r\n  updateClock();\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (timer);\r\n\n\n//# sourceURL=webpack:///./modules/timer.js?\n}");

/***/ },

/***/ "./modules/validation.js"
/*!*******************************!*\
  !*** ./modules/validation.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst validation = () => {\r\n  const inputsText = document.querySelectorAll('input[type=\"text\"]');\r\n  const inputsPlace = document.querySelectorAll(\r\n    'input[placeholder=\"Ваше сообщение\"]',\r\n  );\r\n  const inputsEmail = document.querySelectorAll('input[type=\"email\"]');\r\n  const inputsTel = document.querySelectorAll('input[type=\"tel\"]');\r\n\r\n  const inputs = [...inputsText, ...inputsPlace];\r\n\r\n  // текстовые поля\r\n  inputs.forEach((input) => {\r\n    input.addEventListener('blur', (e) => {\r\n      e.target.value = e.target.value\r\n        .replace(/[^а-яА-Я\\-\\s]/gi, '')\r\n        .replace(/ {2,}/g, ' ')\r\n        .replace(/-{2,}/g, '-')\r\n        .replace(/^[\\s\\-]+|[\\s\\-]+$/g, '')\r\n        .toLowerCase()\r\n        .replace(/(^|\\s)([а-я])/gi, (match, separator, letter) => {\r\n          return separator + letter.toUpperCase();\r\n        });\r\n    });\r\n  });\r\n\r\n  // email поля\r\n  inputsEmail.forEach((input) => {\r\n    input.addEventListener('blur', (e) => {\r\n      e.target.value = e.target.value\r\n        .replace(/[^\\w\\@\\-\\.\\!\\~\\*\\']/gi, '')\r\n        .replace(/-{2,}/g, '-')\r\n        .replace(/^-+|-+$/g, '');\r\n    });\r\n  });\r\n\r\n  // номера телефонов\r\n  inputsTel.forEach((input) => {\r\n    input.addEventListener('blur', (e) => {\r\n      e.target.value = e.target.value\r\n        .replace(/[^\\d\\(\\)\\-]/gi, '')\r\n        .replace(/-{2,}/g, '-')\r\n        .replace(/^-+|-+$/g, '');\r\n    });\r\n  });\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (validation);\r\n\n\n//# sourceURL=webpack:///./modules/validation.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./index.js");
/******/ 	
/******/ })()
;