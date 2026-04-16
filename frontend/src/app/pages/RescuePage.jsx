import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { AlertCircle, MapPin, Camera, Clock, Stethoscope, Home, Heart } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";











export function RescuePage() {
  const [cases, setCases] = useState([
  { id: "RSC-001", location: "Central Park, NY", description: "Injured golden retriever", status: "SHELTERED", date: "2026-04-10" },
  { id: "RSC-002", location: "Downtown, LA", description: "Abandoned puppies", status: "TREATED", date: "2026-04-12" },
  { id: "RSC-003", location: "Beach Area, FL", description: "Lost beagle", status: "ADOPTED", date: "2026-04-14" }]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("Rescue case reported! Help is on the way 🐾");
  };

  const getStatusConfig = (status) => {
    const configs = {
      REPORTED: { color: "bg-red-100 text-red-700", icon: AlertCircle, label: "Reported" },
      IN_PROGRESS: { color: "bg-yellow-100 text-yellow-700", icon: Clock, label: "In Progress" },
      TREATED: { color: "bg-blue-100 text-blue-700", icon: Stethoscope, label: "Treated" },
      SHELTERED: { color: "bg-purple-100 text-purple-700", icon: Home, label: "Sheltered" },
      ADOPTED: { color: "bg-green-100 text-green-700", icon: Heart, label: "Adopted" }
    };
    return configs[status];
  };

  return (/*#__PURE__*/
    _jsxs("div", { className: "min-h-screen bg-gradient-to-br from-background to-muted/30", children: [/*#__PURE__*/
      _jsx(Navbar, {}), /*#__PURE__*/

      _jsxs("div", { className: "container mx-auto px-4 py-12", children: [/*#__PURE__*/
        _jsxs(motion.div, {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "text-center mb-12", children: [/*#__PURE__*/

          _jsx("div", { className: "flex items-center justify-center gap-3 mb-4", children: /*#__PURE__*/
            _jsx("div", { className: "bg-gradient-to-br from-red-400 to-red-600 p-4 rounded-2xl", children: /*#__PURE__*/
              _jsx(AlertCircle, { className: "w-8 h-8 text-white" }) }
            ) }
          ), /*#__PURE__*/
          _jsx("h1", { className: "text-4xl md:text-5xl font-bold mb-4", children: "Report a Rescue Case" }), /*#__PURE__*/
          _jsx("p", { className: "text-xl text-muted-foreground max-w-2xl mx-auto", children: "Help us save a life. Report animals in distress and track their rescue journey" }

          )] }
        ), /*#__PURE__*/

        _jsxs("div", { className: "grid lg:grid-cols-2 gap-8 mb-12", children: [/*#__PURE__*/

          _jsxs(Card, { className: "rounded-3xl border-2 shadow-xl", children: [/*#__PURE__*/
            _jsxs(CardHeader, { children: [/*#__PURE__*/
              _jsx(CardTitle, { children: "Create Rescue Report" }), /*#__PURE__*/
              _jsx(CardDescription, { children: "Provide details about the animal in need" })] }
            ), /*#__PURE__*/
            _jsx(CardContent, { children: /*#__PURE__*/
              _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [/*#__PURE__*/
                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "location", children: "Location" }), /*#__PURE__*/
                  _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                    _jsx(MapPin, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsx(Input, { id: "location", placeholder: "Street address or landmark", className: "pl-10 rounded-xl", required: true })] }
                  )] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "description", children: "Description" }), /*#__PURE__*/
                  _jsx(Textarea, {
                    id: "description",
                    placeholder: "Describe the animal's condition, appearance, and situation...",
                    className: "rounded-xl min-h-[120px]",
                    required: true }
                  )] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "contact", children: "Your Contact Number" }), /*#__PURE__*/
                  _jsx(Input, { id: "contact", type: "tel", placeholder: "+1 (555) 000-0000", className: "rounded-xl", required: true })] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { children: "Upload Photos" }), /*#__PURE__*/
                  _jsxs("div", { className: "border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary transition-colors cursor-pointer", children: [/*#__PURE__*/
                    _jsx(Camera, { className: "w-12 h-12 text-muted-foreground mx-auto mb-3" }), /*#__PURE__*/
                    _jsx("p", { className: "text-sm text-muted-foreground mb-2", children: "Click to upload photos" }), /*#__PURE__*/
                    _jsx("p", { className: "text-xs text-muted-foreground", children: "JPG, PNG up to 10MB each" }), /*#__PURE__*/
                    _jsx("input", { type: "file", className: "hidden", accept: "image/*", multiple: true })] }
                  )] }
                ), /*#__PURE__*/

                _jsxs(Button, { type: "submit", className: "w-full rounded-full bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all", size: "lg", children: [/*#__PURE__*/
                  _jsx(AlertCircle, { className: "w-5 h-5 mr-2" }), "Submit Rescue Report"] }

                )] }
              ) }
            )] }
          ), /*#__PURE__*/


          _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
            _jsxs(CardHeader, { children: [/*#__PURE__*/
              _jsx(CardTitle, { children: "Rescue Process Timeline" }), /*#__PURE__*/
              _jsx(CardDescription, { children: "How we handle rescue cases" })] }
            ), /*#__PURE__*/
            _jsx(CardContent, { children: /*#__PURE__*/
              _jsx("div", { className: "space-y-6", children:
                ["REPORTED", "IN_PROGRESS", "TREATED", "SHELTERED", "ADOPTED"].map((status, index) => {
                  const config = getStatusConfig(status);
                  const Icon = config.icon;
                  return (/*#__PURE__*/
                    _jsxs("div", { className: "flex items-start gap-4", children: [/*#__PURE__*/
                      _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                        _jsx("div", { className: `${config.color} p-3 rounded-2xl`, children: /*#__PURE__*/
                          _jsx(Icon, { className: "w-5 h-5" }) }
                        ),
                        index < 4 && /*#__PURE__*/
                        _jsx("div", { className: "absolute left-1/2 top-12 w-0.5 h-8 bg-border -translate-x-1/2" })] }

                      ), /*#__PURE__*/
                      _jsxs("div", { className: "flex-1 pt-2", children: [/*#__PURE__*/
                        _jsx("h4", { className: "font-bold mb-1", children: config.label }), /*#__PURE__*/
                        _jsxs("p", { className: "text-sm text-muted-foreground", children: [
                          status === "REPORTED" && "Case logged and help dispatched",
                          status === "IN_PROGRESS" && "Rescue team en route to location",
                          status === "TREATED" && "Veterinary care provided",
                          status === "SHELTERED" && "Safe in shelter, ready for adoption",
                          status === "ADOPTED" && "Found a loving forever home"] }
                        )] }
                      )] }, status
                    ));

                }) }
              ) }
            )] }
          )] }
        ), /*#__PURE__*/


        _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
          _jsxs(CardHeader, { children: [/*#__PURE__*/
            _jsx(CardTitle, { children: "Recent Rescue Cases" }), /*#__PURE__*/
            _jsx(CardDescription, { children: "Track ongoing rescues" })] }
          ), /*#__PURE__*/
          _jsx(CardContent, { children: /*#__PURE__*/
            _jsx("div", { className: "space-y-3", children:
              cases.map((rescueCase) => {
                const config = getStatusConfig(rescueCase.status);
                const Icon = config.icon;
                return (/*#__PURE__*/
                  _jsxs("div", { className: "flex items-center justify-between p-4 bg-muted/50 rounded-2xl hover:bg-muted transition-colors", children: [/*#__PURE__*/
                    _jsxs("div", { className: "flex items-center gap-4", children: [/*#__PURE__*/
                      _jsx("div", { className: `${config.color} p-3 rounded-2xl`, children: /*#__PURE__*/
                        _jsx(Icon, { className: "w-5 h-5" }) }
                      ), /*#__PURE__*/
                      _jsxs("div", { children: [/*#__PURE__*/
                        _jsx("h4", { className: "font-bold", children: rescueCase.id }), /*#__PURE__*/
                        _jsx("p", { className: "text-sm text-muted-foreground", children: rescueCase.location }), /*#__PURE__*/
                        _jsx("p", { className: "text-sm text-muted-foreground", children: rescueCase.description })] }
                      )] }
                    ), /*#__PURE__*/
                    _jsxs("div", { className: "text-right", children: [/*#__PURE__*/
                      _jsxs(Badge, { className: `${config.color} rounded-full mb-1`, children: [/*#__PURE__*/
                        _jsx(Icon, { className: "w-3 h-3 mr-1" }),
                        config.label] }
                      ), /*#__PURE__*/
                      _jsx("p", { className: "text-xs text-muted-foreground", children: rescueCase.date })] }
                    )] }, rescueCase.id
                  ));

              }) }
            ) }
          )] }
        )] }
      )] }
    ));

}