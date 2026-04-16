import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Heart, Plus } from "lucide-react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function NGODashboard() {
  const rescueCases = [
  { id: "RSC-201", name: "Golden Retriever", status: "SHELTERED", age: "3 years", location: "Shelter A" },
  { id: "RSC-202", name: "Labrador", status: "TREATED", age: "2 years", location: "Shelter B" },
  { id: "RSC-203", name: "Beagle", status: "IN_PROGRESS", age: "1 year", location: "Rescue Site" }];


  return (/*#__PURE__*/
    _jsxs(DashboardLayout, { title: "NGO Dashboard", subtitle: "Manage rescues and adoptions", children: [/*#__PURE__*/
      _jsx("div", { className: "mb-6", children: /*#__PURE__*/
        _jsxs(Button, { className: "rounded-full bg-gradient-to-r from-primary to-accent", children: [/*#__PURE__*/
          _jsx(Plus, { className: "w-4 h-4 mr-2" }), "Add New Rescue Case"] }

        ) }
      ), /*#__PURE__*/

      _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
        _jsxs(CardHeader, { children: [/*#__PURE__*/
          _jsx(CardTitle, { children: "Active Rescue Cases" }), /*#__PURE__*/
          _jsx(CardDescription, { children: "Manage animals in your care" })] }
        ), /*#__PURE__*/
        _jsx(CardContent, { className: "space-y-3", children:
          rescueCases.map((rescue) => /*#__PURE__*/
          _jsxs("div", { className: "flex items-center justify-between p-4 bg-muted/50 rounded-2xl hover:bg-muted transition-colors", children: [/*#__PURE__*/
            _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
              _jsx("div", { className: "bg-white p-2 rounded-xl", children: /*#__PURE__*/
                _jsx(Heart, { className: "w-5 h-5 text-red-500 fill-current" }) }
              ), /*#__PURE__*/
              _jsxs("div", { children: [/*#__PURE__*/
                _jsx("h4", { className: "font-bold", children: rescue.name }), /*#__PURE__*/
                _jsxs("p", { className: "text-sm text-muted-foreground", children: [rescue.age, " \u2022 ", rescue.location] })] }
              )] }
            ), /*#__PURE__*/
            _jsx(Badge, { className: "bg-blue-100 text-blue-700 rounded-full", children:
              rescue.status.replace(/_/g, ' ') }
            )] }, rescue.id
          )
          ) }
        )] }
      )] }
    ));

}