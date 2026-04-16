import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";export function PawBackground() {
  return (/*#__PURE__*/
    _jsx("div", { className: "fixed inset-0 overflow-hidden pointer-events-none opacity-[0.03] z-0", children: /*#__PURE__*/
      _jsxs("svg", { className: "w-full h-full", xmlns: "http://www.w3.org/2000/svg", children: [/*#__PURE__*/
        _jsx("defs", { children: /*#__PURE__*/
          _jsx("pattern", { id: "paw-pattern", x: "0", y: "0", width: "200", height: "200", patternUnits: "userSpaceOnUse", children: /*#__PURE__*/

            _jsxs("g", { transform: "translate(100, 100)", children: [/*#__PURE__*/

              _jsx("ellipse", { cx: "0", cy: "15", rx: "20", ry: "25", fill: "currentColor" }), /*#__PURE__*/

              _jsx("ellipse", { cx: "-18", cy: "-5", rx: "10", ry: "15", fill: "currentColor", transform: "rotate(-20 -18 -5)" }), /*#__PURE__*/

              _jsx("ellipse", { cx: "-6", cy: "-12", rx: "10", ry: "15", fill: "currentColor", transform: "rotate(-5 -6 -12)" }), /*#__PURE__*/

              _jsx("ellipse", { cx: "6", cy: "-12", rx: "10", ry: "15", fill: "currentColor", transform: "rotate(5 6 -12)" }), /*#__PURE__*/

              _jsx("ellipse", { cx: "18", cy: "-5", rx: "10", ry: "15", fill: "currentColor", transform: "rotate(20 18 -5)" })] }
            ) }
          ) }
        ), /*#__PURE__*/
        _jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: "url(#paw-pattern)", className: "text-primary" })] }
      ) }
    ));

}