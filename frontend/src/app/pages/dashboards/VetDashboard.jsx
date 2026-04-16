import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Stethoscope, CheckCircle, MapPin } from "lucide-react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function VetDashboard() {
  const nearbyRescueCases = [
  { id: "RSC-101", location: "Central Park", distance: "0.5 km", urgency: "HIGH", status: "REPORTED" },
  { id: "RSC-102", location: "Downtown", distance: "1.2 km", urgency: "MEDIUM", status: "IN_PROGRESS" },
  { id: "RSC-103", location: "Riverside", distance: "2.3 km", urgency: "LOW", status: "REPORTED" }];


  return (/*#__PURE__*/
    _jsx(DashboardLayout, { title: "Vet Dashboard", subtitle: "Manage rescue cases and appointments", children: /*#__PURE__*/
      _jsxs("div", { className: "grid lg:grid-cols-2 gap-8", children: [/*#__PURE__*/
        _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
          _jsxs(CardHeader, { children: [/*#__PURE__*/
            _jsx(CardTitle, { children: "Nearby Rescue Cases" }), /*#__PURE__*/
            _jsx(CardDescription, { children: "Animals in need near your clinic" })] }
          ), /*#__PURE__*/
          _jsx(CardContent, { className: "space-y-3", children:
            nearbyRescueCases.map((rescue) => /*#__PURE__*/
            _jsxs("div", { className: "p-4 bg-muted/50 rounded-2xl hover:bg-muted transition-colors", children: [/*#__PURE__*/
              _jsxs("div", { className: "flex items-center justify-between mb-2", children: [/*#__PURE__*/
                _jsx("h4", { className: "font-bold", children: rescue.id }), /*#__PURE__*/
                _jsx(Badge, { className: rescue.urgency === "HIGH" ? "bg-red-100 text-red-700 rounded-full" : "bg-yellow-100 text-yellow-700 rounded-full", children:
                  rescue.urgency }
                )] }
              ), /*#__PURE__*/
              _jsxs("div", { className: "flex items-center gap-4 text-sm text-muted-foreground mb-3", children: [/*#__PURE__*/
                _jsxs("span", { className: "flex items-center gap-1", children: [/*#__PURE__*/
                  _jsx(MapPin, { className: "w-4 h-4" }),
                  rescue.location] }
                ), /*#__PURE__*/
                _jsx("span", { children: rescue.distance })] }
              ), /*#__PURE__*/
              _jsxs(Button, { size: "sm", className: "w-full rounded-full bg-gradient-to-r from-primary to-accent", children: [/*#__PURE__*/
                _jsx(Stethoscope, { className: "w-4 h-4 mr-2" }), "Accept Case"] }

              )] }, rescue.id
            )
            ) }
          )] }
        ), /*#__PURE__*/

        _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
          _jsxs(CardHeader, { children: [/*#__PURE__*/
            _jsx(CardTitle, { children: "My Applications" }), /*#__PURE__*/
            _jsx(CardDescription, { children: "Track rescue case status" })] }
          ), /*#__PURE__*/
          _jsx(CardContent, { className: "space-y-3", children: /*#__PURE__*/
            _jsxs("div", { className: "p-6 text-center bg-muted/50 rounded-2xl", children: [/*#__PURE__*/
              _jsx(CheckCircle, { className: "w-12 h-12 text-green-500 mx-auto mb-3" }), /*#__PURE__*/
              _jsx("h4", { className: "font-bold mb-2", children: "You're All Set!" }), /*#__PURE__*/
              _jsx("p", { className: "text-sm text-muted-foreground", children: "Start accepting rescue cases to make a difference" })] }
            ) }
          )] }
        )] }
      ) }
    ));

}