import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Scissors, Plus } from "lucide-react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function ServiceProviderDashboard() {
  const bookings = [
  { id: "BKG-301", service: "Dog Grooming", client: "John Doe", date: "2026-04-17", time: "10:00 AM", status: "CONFIRMED" },
  { id: "BKG-302", service: "Training Session", client: "Jane Smith", date: "2026-04-18", time: "2:00 PM", status: "PENDING" },
  { id: "BKG-303", service: "Spa Treatment", client: "Mike Johnson", date: "2026-04-19", time: "11:00 AM", status: "CONFIRMED" }];


  return (/*#__PURE__*/
    _jsxs(DashboardLayout, { title: "Service Provider Dashboard", subtitle: "Manage services and bookings", children: [/*#__PURE__*/
      _jsx("div", { className: "mb-6", children: /*#__PURE__*/
        _jsxs(Button, { className: "rounded-full bg-gradient-to-r from-primary to-accent", children: [/*#__PURE__*/
          _jsx(Plus, { className: "w-4 h-4 mr-2" }), "Add New Service"] }

        ) }
      ), /*#__PURE__*/

      _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
        _jsxs(CardHeader, { children: [/*#__PURE__*/
          _jsx(CardTitle, { children: "Upcoming Bookings" }), /*#__PURE__*/
          _jsx(CardDescription, { children: "Your scheduled appointments" })] }
        ), /*#__PURE__*/
        _jsx(CardContent, { className: "space-y-3", children:
          bookings.map((booking) => /*#__PURE__*/
          _jsxs("div", { className: "flex items-center justify-between p-4 bg-muted/50 rounded-2xl hover:bg-muted transition-colors", children: [/*#__PURE__*/
            _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
              _jsx("div", { className: "bg-white p-2 rounded-xl", children: /*#__PURE__*/
                _jsx(Scissors, { className: "w-5 h-5 text-primary" }) }
              ), /*#__PURE__*/
              _jsxs("div", { children: [/*#__PURE__*/
                _jsx("h4", { className: "font-bold", children: booking.service }), /*#__PURE__*/
                _jsxs("p", { className: "text-sm text-muted-foreground", children: [booking.client, " \u2022 ", booking.date, " at ", booking.time] })] }
              )] }
            ), /*#__PURE__*/
            _jsx(Badge, { className: booking.status === "CONFIRMED" ? "bg-green-100 text-green-700 rounded-full" : "bg-yellow-100 text-yellow-700 rounded-full", children:
              booking.status }
            )] }, booking.id
          )
          ) }
        )] }
      )] }
    ));

}