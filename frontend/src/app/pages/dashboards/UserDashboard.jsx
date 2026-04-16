import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { ShoppingBag, Heart, Calendar, Package, CheckCircle, Clock } from "lucide-react";
import { motion } from "motion/react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function UserDashboard() {
  const stats = [
  {
    label: "Active Orders",
    value: "3",
    icon: ShoppingBag,
    color: "text-blue-500",
    bgColor: "bg-blue-50"
  },
  {
    label: "Saved Animals",
    value: "12",
    icon: Heart,
    color: "text-red-500",
    bgColor: "bg-red-50"
  },
  {
    label: "Upcoming Bookings",
    value: "2",
    icon: Calendar,
    color: "text-green-500",
    bgColor: "bg-green-50"
  },
  {
    label: "Rescue Reports",
    value: "5",
    icon: Package,
    color: "text-orange-500",
    bgColor: "bg-orange-50"
  }];


  const orders = [
  {
    id: "ORD-001",
    product: "Premium Dog Food - 10kg",
    date: "2026-04-14",
    status: "Delivered",
    amount: "$45.99",
    statusColor: "bg-green-100 text-green-700",
    icon: CheckCircle
  },
  {
    id: "ORD-002",
    product: "Dog Collar & Leash Set",
    date: "2026-04-15",
    status: "In Transit",
    amount: "$24.99",
    statusColor: "bg-blue-100 text-blue-700",
    icon: Clock
  },
  {
    id: "ORD-003",
    product: "Pet Grooming Kit",
    date: "2026-04-16",
    status: "Processing",
    amount: "$32.50",
    statusColor: "bg-yellow-100 text-yellow-700",
    icon: Clock
  }];


  const rescueHistory = [
  {
    id: "RSC-001",
    location: "Downtown Park",
    date: "2026-04-10",
    status: "ADOPTED",
    statusColor: "bg-green-100 text-green-700"
  },
  {
    id: "RSC-002",
    location: "Main Street",
    date: "2026-04-12",
    status: "SHELTERED",
    statusColor: "bg-blue-100 text-blue-700"
  },
  {
    id: "RSC-003",
    location: "Beach Area",
    date: "2026-04-14",
    status: "IN_PROGRESS",
    statusColor: "bg-yellow-100 text-yellow-700"
  }];


  return (/*#__PURE__*/
    _jsxs(DashboardLayout, { title: "Welcome Back!", subtitle: "Here's what's happening with your account", children: [/*#__PURE__*/

      _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8", children:
        stats.map((stat, index) => {
          const Icon = stat.icon;
          return (/*#__PURE__*/
            _jsx(motion.div, {

              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: index * 0.1 }, children: /*#__PURE__*/

              _jsx(Card, { className: "rounded-3xl border-2 hover:shadow-lg transition-all hover:scale-105", children: /*#__PURE__*/
                _jsx(CardContent, { className: "p-6", children: /*#__PURE__*/
                  _jsxs("div", { className: "flex items-center justify-between", children: [/*#__PURE__*/
                    _jsxs("div", { children: [/*#__PURE__*/
                      _jsx("p", { className: "text-sm text-muted-foreground mb-1", children: stat.label }), /*#__PURE__*/
                      _jsx("h3", { className: "text-3xl font-bold", children: stat.value })] }
                    ), /*#__PURE__*/
                    _jsx("div", { className: `${stat.bgColor} p-3 rounded-2xl`, children: /*#__PURE__*/
                      _jsx(Icon, { className: `w-6 h-6 ${stat.color}` }) }
                    )] }
                  ) }
                ) }
              ) }, stat.label
            ));

        }) }
      ), /*#__PURE__*/

      _jsxs("div", { className: "grid lg:grid-cols-2 gap-8", children: [/*#__PURE__*/

        _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
          _jsxs(CardHeader, { children: [/*#__PURE__*/
            _jsx(CardTitle, { children: "Recent Orders" }), /*#__PURE__*/
            _jsx(CardDescription, { children: "Track your pet supplies orders" })] }
          ), /*#__PURE__*/
          _jsxs(CardContent, { className: "space-y-4", children: [
            orders.map((order) => {
              const StatusIcon = order.icon;
              return (/*#__PURE__*/
                _jsxs("div", {

                  className: "flex items-center justify-between p-4 bg-muted/50 rounded-2xl hover:bg-muted transition-colors", children: [/*#__PURE__*/

                  _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
                    _jsx("div", { className: "bg-white p-2 rounded-xl", children: /*#__PURE__*/
                      _jsx(ShoppingBag, { className: "w-5 h-5 text-primary" }) }
                    ), /*#__PURE__*/
                    _jsxs("div", { children: [/*#__PURE__*/
                      _jsx("p", { className: "font-medium", children: order.product }), /*#__PURE__*/
                      _jsxs("p", { className: "text-sm text-muted-foreground", children: [order.id, " \u2022 ", order.date] })] }
                    )] }
                  ), /*#__PURE__*/
                  _jsxs("div", { className: "text-right", children: [/*#__PURE__*/
                    _jsxs(Badge, { className: `${order.statusColor} rounded-full mb-1`, children: [/*#__PURE__*/
                      _jsx(StatusIcon, { className: "w-3 h-3 mr-1" }),
                      order.status] }
                    ), /*#__PURE__*/
                    _jsx("p", { className: "text-sm font-semibold", children: order.amount })] }
                  )] }, order.id
                ));

            }), /*#__PURE__*/
            _jsx(Button, { variant: "outline", className: "w-full rounded-full", children: "View All Orders" }

            )] }
          )] }
        ), /*#__PURE__*/


        _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
          _jsxs(CardHeader, { children: [/*#__PURE__*/
            _jsx(CardTitle, { children: "Rescue History" }), /*#__PURE__*/
            _jsx(CardDescription, { children: "Animals you've helped rescue" })] }
          ), /*#__PURE__*/
          _jsxs(CardContent, { className: "space-y-4", children: [
            rescueHistory.map((rescue) => /*#__PURE__*/
            _jsxs("div", {

              className: "flex items-center justify-between p-4 bg-muted/50 rounded-2xl hover:bg-muted transition-colors", children: [/*#__PURE__*/

              _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
                _jsx("div", { className: "bg-white p-2 rounded-xl", children: /*#__PURE__*/
                  _jsx(Heart, { className: "w-5 h-5 text-red-500 fill-current" }) }
                ), /*#__PURE__*/
                _jsxs("div", { children: [/*#__PURE__*/
                  _jsx("p", { className: "font-medium", children: rescue.location }), /*#__PURE__*/
                  _jsxs("p", { className: "text-sm text-muted-foreground", children: [rescue.id, " \u2022 ", rescue.date] })] }
                )] }
              ), /*#__PURE__*/
              _jsx(Badge, { className: `${rescue.statusColor} rounded-full`, children:
                rescue.status.replace(/_/g, ' ') }
              )] }, rescue.id
            )
            ), /*#__PURE__*/
            _jsx(Button, { variant: "outline", className: "w-full rounded-full", children: "View All Rescues" }

            )] }
          )] }
        )] }
      )] }
    ));

}