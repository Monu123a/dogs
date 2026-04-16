import { useState } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Building2, Upload, MapPin, FileText, Mail, Phone, CheckCircle, User } from "lucide-react";
import { toast } from "sonner";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function NGORegistrationPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("PENDING");

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("NGO application submitted! We'll review it soon 🐾");
    navigate("/dashboard/ngo");
  };

  return (/*#__PURE__*/
    _jsx("div", { className: "min-h-screen bg-gradient-to-br from-background to-muted/30 py-12 px-4", children: /*#__PURE__*/
      _jsxs("div", { className: "container mx-auto max-w-3xl", children: [/*#__PURE__*/
        _jsxs("div", { className: "text-center mb-8", children: [/*#__PURE__*/
          _jsx("div", { className: "flex items-center justify-center gap-3 mb-4", children: /*#__PURE__*/
            _jsx("div", { className: "bg-gradient-to-br from-purple-400 to-purple-600 p-4 rounded-2xl", children: /*#__PURE__*/
              _jsx(Building2, { className: "w-8 h-8 text-white" }) }
            ) }
          ), /*#__PURE__*/
          _jsx("h1", { className: "text-4xl font-bold mb-2", children: "NGO Registration" }), /*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground text-lg", children: "Partner with us to rescue and rehome animals" })] }
        ), /*#__PURE__*/

        _jsxs(Card, { className: "rounded-3xl border-2 shadow-xl", children: [/*#__PURE__*/
          _jsx(CardHeader, { children: /*#__PURE__*/
            _jsxs("div", { className: "flex items-center justify-between", children: [/*#__PURE__*/
              _jsxs("div", { children: [/*#__PURE__*/
                _jsx(CardTitle, { children: "Organization Details" }), /*#__PURE__*/
                _jsx(CardDescription, { children: "Tell us about your organization" })] }
              ), /*#__PURE__*/
              _jsxs(Badge, { className: status === "PENDING" ? "bg-yellow-100 text-yellow-700 rounded-full" : "bg-green-100 text-green-700 rounded-full", children: [/*#__PURE__*/
                _jsx(CheckCircle, { className: "w-3 h-3 mr-1" }),
                status] }
              )] }
            ) }
          ), /*#__PURE__*/
          _jsx(CardContent, { children: /*#__PURE__*/
            _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [/*#__PURE__*/
              _jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [/*#__PURE__*/
                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "contactName", children: "Contact Person" }), /*#__PURE__*/
                  _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                    _jsx(User, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsx(Input, { id: "contactName", placeholder: "John Smith", className: "pl-10 rounded-xl", required: true })] }
                  )] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "ngoName", children: "NGO Name" }), /*#__PURE__*/
                  _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                    _jsx(Building2, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsx(Input, { id: "ngoName", placeholder: "Animal Welfare Society", className: "pl-10 rounded-xl", required: true })] }
                  )] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "email", children: "Email Address" }), /*#__PURE__*/
                  _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                    _jsx(Mail, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsx(Input, { id: "email", type: "email", placeholder: "contact@ngo.org", className: "pl-10 rounded-xl", required: true })] }
                  )] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "phone", children: "Phone Number" }), /*#__PURE__*/
                  _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                    _jsx(Phone, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsx(Input, { id: "phone", type: "tel", placeholder: "+1 (555) 000-0000", className: "pl-10 rounded-xl", required: true })] }
                  )] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "registration", children: "Registration Number" }), /*#__PURE__*/
                  _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                    _jsx(FileText, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsx(Input, { id: "registration", placeholder: "REG-12345", className: "pl-10 rounded-xl", required: true })] }
                  )] }
                ), /*#__PURE__*/

                _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx(Label, { htmlFor: "location", children: "Location" }), /*#__PURE__*/
                  _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                    _jsx(MapPin, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsx(Input, { id: "location", placeholder: "City, State", className: "pl-10 rounded-xl", required: true })] }
                  )] }
                )] }
              ), /*#__PURE__*/

              _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                _jsx(Label, { htmlFor: "mission", children: "Mission Statement" }), /*#__PURE__*/
                _jsx(Textarea, { id: "mission", placeholder: "Describe your organization's mission...", className: "rounded-xl min-h-[100px]", required: true })] }
              ), /*#__PURE__*/

              _jsxs("div", { className: "space-y-2", children: [/*#__PURE__*/
                _jsx(Label, { htmlFor: "documents", children: "Registration Documents" }), /*#__PURE__*/
                _jsxs("div", { className: "border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary transition-colors cursor-pointer", children: [/*#__PURE__*/
                  _jsx(Upload, { className: "w-12 h-12 text-muted-foreground mx-auto mb-3" }), /*#__PURE__*/
                  _jsx("p", { className: "text-sm text-muted-foreground mb-2", children: "Click to upload or drag and drop" }), /*#__PURE__*/
                  _jsx("p", { className: "text-xs text-muted-foreground", children: "PDF, JPG, PNG up to 10MB" }), /*#__PURE__*/
                  _jsx("input", { id: "documents", type: "file", className: "hidden", accept: ".pdf,.jpg,.jpeg,.png", multiple: true })] }
                )] }
              ), /*#__PURE__*/

              _jsxs(Button, { type: "submit", className: "w-full rounded-full bg-gradient-to-r from-primary to-accent hover:shadow-lg transition-all", size: "lg", children: [/*#__PURE__*/
                _jsx(CheckCircle, { className: "w-5 h-5 mr-2" }), "Submit Application"] }

              )] }
            ) }
          )] }
        )] }
      ) }
    ));

}