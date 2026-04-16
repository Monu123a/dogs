
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import {
  PawPrint,
  Home,
  MapPin,
  AlertCircle,
  Heart,
  ShoppingBag,
  Settings,
  LogOut,
  Menu,
  X } from
"lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";







export function DashboardLayout({ children, title, subtitle }) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
  { icon: Home, label: "Dashboard", path: "/dashboard/user" },
  { icon: MapPin, label: "Find Help", path: "/map" },
  { icon: AlertCircle, label: "Rescue", path: "/rescue" },
  { icon: Heart, label: "Adoption", path: "/adoption" },
  { icon: ShoppingBag, label: "Marketplace", path: "/marketplace" },
  { icon: Settings, label: "Settings", path: "#" }];


  const handleLogout = () => {
    navigate("/");
  };

  return (/*#__PURE__*/
    _jsxs("div", { className: "min-h-screen bg-gradient-to-br from-background to-muted/30", children: [/*#__PURE__*/

      _jsxs("div", { className: "lg:hidden bg-white border-b border-border p-4 flex items-center justify-between sticky top-0 z-50", children: [/*#__PURE__*/
        _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
          _jsx("div", { className: "bg-gradient-to-br from-primary to-accent p-2 rounded-xl", children: /*#__PURE__*/
            _jsx(PawPrint, { className: "w-5 h-5 text-white" }) }
          ), /*#__PURE__*/
          _jsx("div", { children: /*#__PURE__*/
            _jsx("h1", { className: "font-bold text-sm", children: "PawRescue" }) }
          )] }
        ), /*#__PURE__*/
        _jsx("button", {
          onClick: () => setSidebarOpen(!sidebarOpen),
          className: "p-2 rounded-xl hover:bg-muted transition-colors", children:

          sidebarOpen ? /*#__PURE__*/_jsx(X, { className: "w-6 h-6" }) : /*#__PURE__*/_jsx(Menu, { className: "w-6 h-6" }) }
        )] }
      ), /*#__PURE__*/

      _jsxs("div", { className: "flex", children: [/*#__PURE__*/

        _jsx(AnimatePresence, { children:
          (sidebarOpen || window.innerWidth >= 1024) && /*#__PURE__*/
          _jsxs(motion.aside, {
            initial: { x: -300 },
            animate: { x: 0 },
            exit: { x: -300 },
            transition: { type: "spring", bounce: 0, duration: 0.4 },
            className: "fixed lg:sticky top-0 left-0 h-screen w-64 bg-white border-r border-border p-6 z-40 lg:z-10", children: [/*#__PURE__*/


            _jsxs("div", { className: "flex items-center gap-2 mb-8", children: [/*#__PURE__*/
              _jsx("div", { className: "bg-gradient-to-br from-primary to-accent p-2.5 rounded-2xl shadow-lg", children: /*#__PURE__*/
                _jsx(PawPrint, { className: "w-6 h-6 text-white" }) }
              ), /*#__PURE__*/
              _jsxs("div", { children: [/*#__PURE__*/
                _jsx("h1", { className: "text-lg font-bold", children: "PawRescue" }), /*#__PURE__*/
                _jsx("p", { className: "text-xs text-muted-foreground", children: "Dashboard" })] }
              )] }
            ), /*#__PURE__*/


            _jsx("nav", { className: "space-y-2", children:
              menuItems.map((item) => {
                const Icon = item.icon;
                return (/*#__PURE__*/
                  _jsxs("button", {

                    onClick: () => {
                      navigate(item.path);
                      setSidebarOpen(false);
                    },
                    className: "w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-muted transition-colors text-left group", children: [/*#__PURE__*/

                    _jsx(Icon, { className: "w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" }), /*#__PURE__*/
                    _jsx("span", { className: "font-medium", children: item.label })] }, item.label
                  ));

              }) }
            ), /*#__PURE__*/


            _jsx("div", { className: "absolute bottom-6 left-6 right-6", children: /*#__PURE__*/
              _jsxs(Button, {
                variant: "outline",
                onClick: handleLogout,
                className: "w-full rounded-xl border-2 hover:bg-destructive hover:text-white hover:border-destructive", children: [/*#__PURE__*/

                _jsx(LogOut, { className: "w-5 h-5 mr-2" }), "Logout"] }

              ) }
            )] }
          ) }

        ),


        sidebarOpen && /*#__PURE__*/
        _jsx("div", {
          className: "fixed inset-0 bg-black/50 z-30 lg:hidden",
          onClick: () => setSidebarOpen(false) }
        ), /*#__PURE__*/



        _jsx("main", { className: "flex-1 p-6 lg:p-8", children: /*#__PURE__*/
          _jsxs("div", { className: "max-w-7xl mx-auto", children: [/*#__PURE__*/

            _jsxs("div", { className: "mb-8", children: [/*#__PURE__*/
              _jsx("h1", { className: "text-3xl md:text-4xl font-bold mb-2", children: title }),
              subtitle && /*#__PURE__*/_jsx("p", { className: "text-muted-foreground text-lg", children: subtitle })] }
            ),


            children] }
          ) }
        )] }
      )] }
    ));

}