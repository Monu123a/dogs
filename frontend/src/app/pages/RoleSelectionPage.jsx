import { useNavigate } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { PawPrint, User, Stethoscope, Building2, AlertCircle, Scissors, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";












export function RoleSelectionPage() {
  const navigate = useNavigate();

  const roles = [
  {
    id: "USER",
    icon: User,
    title: "Pet Owner / Supporter",
    description: "Adopt, shop, and support rescue efforts",
    route: "/dashboard/user",
    color: "from-blue-400 to-blue-600"
  },
  {
    id: "VET",
    icon: Stethoscope,
    title: "Veterinarian",
    description: "Provide medical care for rescue animals",
    route: "/register/vet",
    color: "from-green-400 to-green-600"
  },
  {
    id: "NGO",
    icon: Building2,
    title: "NGO / Organization",
    description: "Manage rescue operations and adoptions",
    route: "/register/ngo",
    color: "from-purple-400 to-purple-600"
  },
  {
    id: "RESCUER",
    icon: AlertCircle,
    title: "Independent Rescuer",
    description: "Report and assist in animal rescue cases",
    route: "/dashboard/user",
    color: "from-red-400 to-red-600"
  },
  {
    id: "SERVICE_PROVIDER",
    icon: Scissors,
    title: "Service Provider",
    description: "Offer grooming, training, and pet services",
    route: "/dashboard/service-provider",
    color: "from-pink-400 to-pink-600"
  },
  {
    id: "SELLER",
    icon: ShoppingBag,
    title: "Pet Store / Seller",
    description: "Sell pet essentials and products",
    route: "/dashboard/seller",
    color: "from-orange-400 to-orange-600"
  }];


  const handleRoleSelect = (role) => {
    toast.success(`Welcome as ${role.title}! 🐾`);
    navigate(role.route);
  };

  return (/*#__PURE__*/
    _jsxs("div", { className: "min-h-screen bg-gradient-to-br from-background via-muted/30 to-background py-12 px-4 relative overflow-hidden", children: [/*#__PURE__*/
      _jsx("div", { className: "absolute inset-0 opacity-5", children: /*#__PURE__*/
        _jsxs("svg", { className: "w-full h-full", xmlns: "http://www.w3.org/2000/svg", children: [/*#__PURE__*/
          _jsx("defs", { children: /*#__PURE__*/
            _jsx("pattern", { id: "paw-pattern-role", x: "0", y: "0", width: "150", height: "150", patternUnits: "userSpaceOnUse", children: /*#__PURE__*/
              _jsxs("g", { transform: "translate(75, 75)", children: [/*#__PURE__*/
                _jsx("ellipse", { cx: "0", cy: "12", rx: "15", ry: "18", fill: "currentColor", className: "text-primary" }), /*#__PURE__*/
                _jsx("ellipse", { cx: "-14", cy: "-4", rx: "8", ry: "12", fill: "currentColor", className: "text-primary" }), /*#__PURE__*/
                _jsx("ellipse", { cx: "-5", cy: "-9", rx: "8", ry: "12", fill: "currentColor", className: "text-primary" }), /*#__PURE__*/
                _jsx("ellipse", { cx: "5", cy: "-9", rx: "8", ry: "12", fill: "currentColor", className: "text-primary" }), /*#__PURE__*/
                _jsx("ellipse", { cx: "14", cy: "-4", rx: "8", ry: "12", fill: "currentColor", className: "text-primary" })] }
              ) }
            ) }
          ), /*#__PURE__*/
          _jsx("rect", { x: "0", y: "0", width: "100%", height: "100%", fill: "url(#paw-pattern-role)" })] }
        ) }
      ), /*#__PURE__*/

      _jsxs("div", { className: "container mx-auto max-w-6xl relative z-10", children: [/*#__PURE__*/
        _jsxs(motion.div, {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "text-center mb-12", children: [/*#__PURE__*/

          _jsx("div", { className: "flex items-center justify-center gap-3 mb-6", children: /*#__PURE__*/
            _jsx("div", { className: "bg-gradient-to-br from-primary to-accent p-4 rounded-2xl shadow-lg", children: /*#__PURE__*/
              _jsx(PawPrint, { className: "w-10 h-10 text-white" }) }
            ) }
          ), /*#__PURE__*/
          _jsx("h1", { className: "text-4xl md:text-5xl font-bold mb-4", children: "Choose Your Role" }), /*#__PURE__*/
          _jsx("p", { className: "text-xl text-muted-foreground max-w-2xl mx-auto", children: "Select how you'd like to contribute to our mission of helping animals in need" }

          )] }
        ), /*#__PURE__*/

        _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children:
          roles.map((role, index) => {
            const Icon = role.icon;
            return (/*#__PURE__*/
              _jsx(motion.div, {

                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.5, delay: index * 0.1 }, children: /*#__PURE__*/

                _jsxs(Card, {
                  onClick: () => handleRoleSelect(role),
                  className: "cursor-pointer group hover:shadow-2xl transition-all duration-300 hover:scale-105 rounded-3xl border-2 overflow-hidden h-full", children: [/*#__PURE__*/

                  _jsx("div", { className: `h-2 bg-gradient-to-r ${role.color}` }), /*#__PURE__*/
                  _jsxs(CardHeader, { className: "text-center pb-4", children: [/*#__PURE__*/
                    _jsxs("div", { className: "mx-auto mb-4 relative", children: [/*#__PURE__*/
                      _jsx("div", { className: `absolute inset-0 bg-gradient-to-r ${role.color} rounded-2xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity` }), /*#__PURE__*/
                      _jsx("div", { className: `relative bg-gradient-to-r ${role.color} p-4 rounded-2xl shadow-lg`, children: /*#__PURE__*/
                        _jsx(Icon, { className: "w-8 h-8 text-white" }) }
                      )] }
                    ), /*#__PURE__*/
                    _jsx(CardTitle, { className: "text-xl mb-2", children: role.title }), /*#__PURE__*/
                    _jsx(CardDescription, { className: "text-sm", children: role.description })] }
                  ), /*#__PURE__*/
                  _jsx(CardContent, { className: "text-center pb-6", children: /*#__PURE__*/
                    _jsxs("div", { className: "inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all", children: ["Get Started", /*#__PURE__*/

                      _jsx("span", { className: "text-xl", children: "\u2192" })] }
                    ) }
                  )] }
                ) }, role.id
              ));

          }) }
        ), /*#__PURE__*/

        _jsx(motion.div, {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.5, delay: 0.8 },
          className: "text-center mt-8", children: /*#__PURE__*/

          _jsxs("p", { className: "text-sm text-muted-foreground", children: ["Not sure yet?",
            " ", /*#__PURE__*/
            _jsx("button", {
              onClick: () => navigate("/dashboard/user"),
              className: "text-primary hover:underline font-medium", children:
              "Continue as a regular user" }

            )] }
          ) }
        )] }
      )] }
    ));

}