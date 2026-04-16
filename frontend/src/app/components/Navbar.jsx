import { Link, useNavigate } from "react-router";
import { Button } from "./ui/button";
import { Heart, PawPrint, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";





export function Navbar({ transparent = false }) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (/*#__PURE__*/
    _jsxs("nav", { className: `sticky top-0 z-50 ${transparent ? 'bg-transparent' : 'bg-white/80 backdrop-blur-md border-b border-border'}`, children: [/*#__PURE__*/
      _jsx("div", { className: "container mx-auto px-4 py-4", children: /*#__PURE__*/
        _jsxs("div", { className: "flex items-center justify-between", children: [/*#__PURE__*/

          _jsxs(Link, { to: "/", className: "flex items-center gap-2 group", children: [/*#__PURE__*/
            _jsxs("div", { className: "relative", children: [/*#__PURE__*/
              _jsx("div", { className: "absolute inset-0 bg-primary/20 rounded-2xl blur-lg group-hover:blur-xl transition-all" }), /*#__PURE__*/
              _jsx("div", { className: "relative bg-gradient-to-br from-primary to-accent p-2.5 rounded-2xl shadow-lg", children: /*#__PURE__*/
                _jsx(PawPrint, { className: "w-6 h-6 text-white" }) }
              )] }
            ), /*#__PURE__*/
            _jsxs("div", { children: [/*#__PURE__*/
              _jsx("h1", { className: "text-xl font-bold text-foreground", children: "PawRescue" }), /*#__PURE__*/
              _jsx("p", { className: "text-xs text-muted-foreground", children: "Every Paw Matters" })] }
            )] }
          ), /*#__PURE__*/


          _jsxs("div", { className: "hidden md:flex items-center gap-6", children: [/*#__PURE__*/
            _jsx(Link, { to: "/map", className: "text-foreground hover:text-primary transition-colors font-medium", children: "Find Help" }

            ), /*#__PURE__*/
            _jsx(Link, { to: "/rescue", className: "text-foreground hover:text-primary transition-colors font-medium", children: "Report Rescue" }

            ), /*#__PURE__*/
            _jsx(Link, { to: "/adoption", className: "text-foreground hover:text-primary transition-colors font-medium", children: "Adopt" }

            ), /*#__PURE__*/
            _jsx(Link, { to: "/marketplace", className: "text-foreground hover:text-primary transition-colors font-medium", children: "Shop" }

            )] }
          ), /*#__PURE__*/


          _jsxs("div", { className: "hidden md:flex items-center gap-3", children: [/*#__PURE__*/
            _jsx(Button, {
              variant: "ghost",
              size: "sm",
              onClick: () => navigate("/login"),
              className: "rounded-full", children:
              "Login" }

            ), /*#__PURE__*/
            _jsxs(Button, {
              size: "sm",
              onClick: () => navigate("/signup"),
              className: "rounded-full bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all", children: [/*#__PURE__*/

              _jsx(Heart, { className: "w-4 h-4 mr-2" }), "Get Started"] }

            )] }
          ), /*#__PURE__*/


          _jsx("button", {
            className: "md:hidden p-2 rounded-xl hover:bg-muted transition-colors",
            onClick: () => setMobileMenuOpen(!mobileMenuOpen), children:

            mobileMenuOpen ? /*#__PURE__*/_jsx(X, { className: "w-6 h-6" }) : /*#__PURE__*/_jsx(Menu, { className: "w-6 h-6" }) }
          )] }
        ) }
      ), /*#__PURE__*/


      _jsx(AnimatePresence, { children:
        mobileMenuOpen && /*#__PURE__*/
        _jsx(motion.div, {
          initial: { opacity: 0, height: 0 },
          animate: { opacity: 1, height: 'auto' },
          exit: { opacity: 0, height: 0 },
          className: "md:hidden bg-white border-t border-border overflow-hidden", children: /*#__PURE__*/

          _jsxs("div", { className: "container mx-auto px-4 py-4 space-y-2", children: [/*#__PURE__*/
            _jsx(Link, {
              to: "/map",
              className: "block px-4 py-3 rounded-xl hover:bg-muted transition-colors font-medium",
              onClick: () => setMobileMenuOpen(false), children:
              "Find Help" }

            ), /*#__PURE__*/
            _jsx(Link, {
              to: "/rescue",
              className: "block px-4 py-3 rounded-xl hover:bg-muted transition-colors font-medium",
              onClick: () => setMobileMenuOpen(false), children:
              "Report Rescue" }

            ), /*#__PURE__*/
            _jsx(Link, {
              to: "/adoption",
              className: "block px-4 py-3 rounded-xl hover:bg-muted transition-colors font-medium",
              onClick: () => setMobileMenuOpen(false), children:
              "Adopt" }

            ), /*#__PURE__*/
            _jsx(Link, {
              to: "/marketplace",
              className: "block px-4 py-3 rounded-xl hover:bg-muted transition-colors font-medium",
              onClick: () => setMobileMenuOpen(false), children:
              "Shop" }

            ), /*#__PURE__*/
            _jsxs("div", { className: "pt-2 space-y-2", children: [/*#__PURE__*/
              _jsx(Button, {
                variant: "outline",
                className: "w-full rounded-full",
                onClick: () => {
                  navigate("/login");
                  setMobileMenuOpen(false);
                }, children:
                "Login" }

              ), /*#__PURE__*/
              _jsxs(Button, {
                className: "w-full rounded-full bg-gradient-to-r from-primary to-accent",
                onClick: () => {
                  navigate("/signup");
                  setMobileMenuOpen(false);
                }, children: [/*#__PURE__*/

                _jsx(Heart, { className: "w-4 h-4 mr-2" }), "Get Started"] }

              )] }
            )] }
          ) }
        ) }

      )] }
    ));

}