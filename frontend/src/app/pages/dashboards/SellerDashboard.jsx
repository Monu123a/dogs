import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { ShoppingBag, Package, DollarSign, TrendingUp, Plus } from "lucide-react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function SellerDashboard() {
  const stats = [
  { label: "Total Products", value: "24", icon: Package, color: "text-blue-500", bgColor: "bg-blue-50" },
  { label: "Active Orders", value: "12", icon: ShoppingBag, color: "text-green-500", bgColor: "bg-green-50" },
  { label: "Revenue", value: "$2,450", icon: DollarSign, color: "text-orange-500", bgColor: "bg-orange-50" },
  { label: "Growth", value: "+23%", icon: TrendingUp, color: "text-purple-500", bgColor: "bg-purple-50" }];


  const recentOrders = [
  { id: "ORD-401", product: "Dog Food - Premium", quantity: 2, amount: "$89.98", status: "SHIPPED" },
  { id: "ORD-402", product: "Chew Toys Set", quantity: 1, amount: "$24.99", status: "PROCESSING" },
  { id: "ORD-403", product: "Dog Bed Deluxe", quantity: 1, amount: "$79.99", status: "DELIVERED" }];


  return (/*#__PURE__*/
    _jsxs(DashboardLayout, { title: "Seller Dashboard", subtitle: "Manage products and orders", children: [/*#__PURE__*/
      _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8", children:
        stats.map((stat) => {
          const Icon = stat.icon;
          return (/*#__PURE__*/
            _jsx(Card, { className: "rounded-3xl border-2", children: /*#__PURE__*/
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
              ) }, stat.label
            ));

        }) }
      ), /*#__PURE__*/

      _jsx("div", { className: "mb-6", children: /*#__PURE__*/
        _jsxs(Button, { className: "rounded-full bg-gradient-to-r from-primary to-accent", children: [/*#__PURE__*/
          _jsx(Plus, { className: "w-4 h-4 mr-2" }), "Add New Product"] }

        ) }
      ), /*#__PURE__*/

      _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
        _jsxs(CardHeader, { children: [/*#__PURE__*/
          _jsx(CardTitle, { children: "Recent Orders" }), /*#__PURE__*/
          _jsx(CardDescription, { children: "Track your sales" })] }
        ), /*#__PURE__*/
        _jsx(CardContent, { className: "space-y-3", children:
          recentOrders.map((order) => /*#__PURE__*/
          _jsxs("div", { className: "flex items-center justify-between p-4 bg-muted/50 rounded-2xl hover:bg-muted transition-colors", children: [/*#__PURE__*/
            _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
              _jsx("div", { className: "bg-white p-2 rounded-xl", children: /*#__PURE__*/
                _jsx(Package, { className: "w-5 h-5 text-primary" }) }
              ), /*#__PURE__*/
              _jsxs("div", { children: [/*#__PURE__*/
                _jsx("h4", { className: "font-bold", children: order.product }), /*#__PURE__*/
                _jsxs("p", { className: "text-sm text-muted-foreground", children: ["Qty: ", order.quantity, " \u2022 ", order.amount] })] }
              )] }
            ), /*#__PURE__*/
            _jsx(Badge, { className: order.status === "DELIVERED" ? "bg-green-100 text-green-700 rounded-full" : "bg-blue-100 text-blue-700 rounded-full", children:
              order.status }
            )] }, order.id
          )
          ) }
        )] }
      )] }
    ));

}