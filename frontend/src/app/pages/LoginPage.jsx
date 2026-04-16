import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { PawPrint, Mail, Lock, Chrome } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";
import { toast } from "sonner";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    toast.success("Welcome back! 🐾");
    // Mock login - redirect to user dashboard
    navigate("/dashboard/user");
  };

  const handleGoogleLogin = () => {
    toast.success("Google login successful! 🐾");
    navigate("/dashboard/user");
  };

  return (/*#__PURE__*/
    _jsxs("div", { className: "min-h-screen grid lg:grid-cols-2", children: [/*#__PURE__*/

      _jsx("div", { className: "flex items-center justify-center p-8 bg-gradient-to-br from-background to-muted/30", children: /*#__PURE__*/
        _jsxs(motion.div, {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "w-full max-w-md", children: [/*#__PURE__*/


          _jsxs("div", { className: "flex items-center justify-center gap-2 mb-8", children: [/*#__PURE__*/
            _jsx("div", { className: "bg-gradient-to-br from-primary to-accent p-3 rounded-2xl shadow-lg", children: /*#__PURE__*/
              _jsx(PawPrint, { className: "w-8 h-8 text-white" }) }
            ), /*#__PURE__*/
            _jsxs("div", { children: [/*#__PURE__*/
              _jsx("h1", { className: "text-2xl font-bold", children: "PawRescue" }), /*#__PURE__*/
              _jsx("p", { className: "text-xs text-muted-foreground", children: "Welcome back!" })] }
            )] }
          ), /*#__PURE__*/

          _jsxs(Card, { className: "border-2 rounded-3xl shadow-xl", children: [/*#__PURE__*/
            _jsxs(CardHeader, { className: "text-center", children: [/*#__PURE__*/
              _jsx(CardTitle, { className: "text-3xl", children: "Login" }), /*#__PURE__*/
              _jsx(CardDescription, { children: "Sign in to help paws in need" })] }
            ), /*#__PURE__*/
            _jsxs(CardContent, { children: [/*#__PURE__*/
              _jsxs("form", { onSubmit: handleLogin, className: "space-y-4", children: [/*#__PURE__*/
                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "email", children: "Email" }), /*#__PURE__*/
                  _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                    _jsx(Mail, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsx(Input, {
                      id: "email",
                      type: "email",
                      placeholder: "your@email.com",
                      value: email,
                      onChange: (e) => setEmail(e.target.value),
                      className: "pl-10 rounded-xl",
                      required: true }
                    )] }
                  )] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "password", children: "Password" }), /*#__PURE__*/
                  _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                    _jsx(Lock, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsx(Input, {
                      id: "password",
                      type: "password",
                      placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022",
                      value: password,
                      onChange: (e) => setPassword(e.target.value),
                      className: "pl-10 rounded-xl",
                      required: true }
                    )] }
                  )] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "flex items-center justify-between text-sm", children: [/*#__PURE__*/
                  _jsxs("label", { className: "flex items-center gap-2 cursor-pointer", children: [/*#__PURE__*/
                    _jsx("input", { type: "checkbox", className: "rounded" }), /*#__PURE__*/
                    _jsx("span", { className: "text-muted-foreground", children: "Remember me" })] }
                  ), /*#__PURE__*/
                  _jsx("a", { href: "#", className: "text-primary hover:underline", children: "Forgot password?" }

                  )] }
                ), /*#__PURE__*/

                _jsx(Button, {
                  type: "submit",
                  className: "w-full rounded-full bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all",
                  size: "lg", children:
                  "Login" }

                )] }
              ), /*#__PURE__*/

              _jsxs("div", { className: "relative my-6", children: [/*#__PURE__*/
                _jsx("div", { className: "absolute inset-0 flex items-center", children: /*#__PURE__*/
                  _jsx("div", { className: "w-full border-t border-border" }) }
                ), /*#__PURE__*/
                _jsx("div", { className: "relative flex justify-center text-sm", children: /*#__PURE__*/
                  _jsx("span", { className: "px-4 bg-card text-muted-foreground", children: "Or continue with" }) }
                )] }
              ), /*#__PURE__*/

              _jsxs(Button, {
                type: "button",
                variant: "outline",
                onClick: handleGoogleLogin,
                className: "w-full rounded-full border-2",
                size: "lg", children: [/*#__PURE__*/

                _jsx(Chrome, { className: "w-5 h-5 mr-2" }), "Google"] }

              ), /*#__PURE__*/

              _jsxs("p", { className: "text-center text-sm text-muted-foreground mt-6", children: ["Don't have an account?",
                " ", /*#__PURE__*/
                _jsx("button", {
                  onClick: () => navigate("/signup"),
                  className: "text-primary hover:underline font-medium", children:
                  "Sign up" }

                )] }
              )] }
            )] }
          )] }
        ) }
      ), /*#__PURE__*/


      _jsxs("div", { className: "hidden lg:flex items-center justify-center bg-gradient-to-br from-primary via-accent to-secondary p-12 relative overflow-hidden", children: [/*#__PURE__*/
        _jsx("div", { className: "absolute inset-0 opacity-10", children: /*#__PURE__*/
          _jsxs("svg", { className: "w-full h-full", xmlns: "http://www.w3.org/2000/svg", children: [/*#__PURE__*/
            _jsx("defs", { children: /*#__PURE__*/
              _jsx("pattern", { id: "paw-pattern-login", x: "0", y: "0", width: "100", height: "100", patternUnits: "userSpaceOnUse", children: /*#__PURE__*/
                _jsxs("g", { transform: "translate(50, 50)", children: [/*#__PURE__*/
                  _jsx("ellipse", { cx: "0", cy: "8", rx: "10", ry: "12", fill: "white" }), /*#__PURE__*/
                  _jsx("ellipse", { cx: "-9", cy: "-3", rx: "5", ry: "8", fill: "white" }), /*#__PURE__*/
                  _jsx("ellipse", { cx: "-3", cy: "-6", rx: "5", ry: "8", fill: "white" }), /*#__PURE__*/
                  _jsx("ellipse", { cx: "3", cy: "-6", rx: "5", ry: "8", fill: "white" }), /*#__PURE__*/
                  _jsx("ellipse", { cx: "9", cy: "-3", rx: "5", ry: "8", fill: "white" })] }
                ) }
              ) }
            ), /*#__PURE__*/
            _jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: "url(#paw-pattern-login)" })] }
          ) }
        ), /*#__PURE__*/

        _jsxs(motion.div, {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.6 },
          className: "relative z-10 text-center text-white max-w-md", children: [/*#__PURE__*/

          _jsx("div", { className: "bg-white/10 backdrop-blur-md rounded-[3rem] p-8 mb-8", children: /*#__PURE__*/
            _jsx(ImageWithFallback, {
              src: "https://images.unsplash.com/photo-1584750419145-4506bd810383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBkb2clMjBpbGx1c3RyYXRpb24lMjBwbGF5ZnVsfGVufDF8fHx8MTc3NjMzNDczNHww&ixlib=rb-4.1.0&q=80&w=1080",
              alt: "Cute puppy",
              className: "w-full h-96 object-cover rounded-3xl" }
            ) }
          ), /*#__PURE__*/
          _jsx("h2", { className: "text-4xl font-bold mb-4", children: "Welcome Back!" }), /*#__PURE__*/
          _jsx("p", { className: "text-xl text-white/90", children: "Every login is a step towards saving a life. Thank you for being a hero! \uD83D\uDC3E" }

          )] }
        )] }
      )] }
    ));

}