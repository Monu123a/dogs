import { useState } from "react";
import { DashboardLayout } from "../../components/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { CheckCircle, XCircle, Clock, Stethoscope, Building2, FileText, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

























export function AdminDashboard() {
  const [vetApplications, setVetApplications] = useState([
  {
    id: "VET-001",
    name: "Dr. Sarah Johnson",
    email: "sarah@vetclinic.com",
    clinicName: "Pet Care Clinic",
    license: "LIC-12345",
    location: "New York, NY",
    date: "2026-04-15",
    status: "PENDING"
  },
  {
    id: "VET-002",
    name: "Dr. Michael Chen",
    email: "mchen@animalcare.com",
    clinicName: "Animal Care Center",
    license: "LIC-67890",
    location: "Los Angeles, CA",
    date: "2026-04-14",
    status: "PENDING"
  },
  {
    id: "VET-003",
    name: "Dr. Emily Rodriguez",
    email: "emily@pawsvet.com",
    clinicName: "Paws Veterinary",
    license: "LIC-11111",
    location: "Chicago, IL",
    date: "2026-04-13",
    status: "VERIFIED"
  }]
  );

  const [ngoApplications, setNGOApplications] = useState([
  {
    id: "NGO-001",
    name: "John Smith",
    email: "john@rescuepaws.org",
    ngoName: "Rescue Paws Foundation",
    registration: "REG-98765",
    location: "Boston, MA",
    date: "2026-04-15",
    status: "PENDING"
  },
  {
    id: "NGO-002",
    name: "Maria Garcia",
    email: "maria@animalwelfare.org",
    ngoName: "Animal Welfare Society",
    registration: "REG-54321",
    location: "Seattle, WA",
    date: "2026-04-14",
    status: "PENDING"
  }]
  );

  const handleVetApproval = (id, newStatus) => {
    setVetApplications((prev) =>
    prev.map((app) => app.id === id ? { ...app, status: newStatus } : app)
    );
    toast.success(
      newStatus === "VERIFIED" ?
      "Veterinarian approved! 🐾" :
      "Application rejected"
    );
  };

  const handleNGOApproval = (id, newStatus) => {
    setNGOApplications((prev) =>
    prev.map((app) => app.id === id ? { ...app, status: newStatus } : app)
    );
    toast.success(
      newStatus === "VERIFIED" ?
      "NGO approved! 🐾" :
      "Application rejected"
    );
  };

  const getStatusBadge = (status) => {
    const styles = {
      PENDING: "bg-yellow-100 text-yellow-700",
      VERIFIED: "bg-green-100 text-green-700",
      REJECTED: "bg-red-100 text-red-700"
    };
    const icons = {
      PENDING: Clock,
      VERIFIED: CheckCircle,
      REJECTED: XCircle
    };
    const Icon = icons[status];
    return (/*#__PURE__*/
      _jsxs(Badge, { className: `${styles[status]} rounded-full`, children: [/*#__PURE__*/
        _jsx(Icon, { className: "w-3 h-3 mr-1" }),
        status] }
      ));

  };

  const stats = [
  {
    label: "Pending Vets",
    value: vetApplications.filter((v) => v.status === "PENDING").length.toString(),
    icon: Stethoscope,
    color: "text-blue-500",
    bgColor: "bg-blue-50"
  },
  {
    label: "Pending NGOs",
    value: ngoApplications.filter((n) => n.status === "PENDING").length.toString(),
    icon: Building2,
    color: "text-purple-500",
    bgColor: "bg-purple-50"
  },
  {
    label: "Total Verified",
    value: (
    vetApplications.filter((v) => v.status === "VERIFIED").length +
    ngoApplications.filter((n) => n.status === "VERIFIED").length).
    toString(),
    icon: CheckCircle,
    color: "text-green-500",
    bgColor: "bg-green-50"
  },
  {
    label: "Total Applications",
    value: (vetApplications.length + ngoApplications.length).toString(),
    icon: FileText,
    color: "text-orange-500",
    bgColor: "bg-orange-50"
  }];


  return (/*#__PURE__*/
    _jsxs(DashboardLayout, { title: "Admin Dashboard", subtitle: "Manage applications and approvals", children: [/*#__PURE__*/

      _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8", children:
        stats.map((stat, index) => {
          const Icon = stat.icon;
          return (/*#__PURE__*/
            _jsx(motion.div, {

              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.4, delay: index * 0.1 }, children: /*#__PURE__*/

              _jsx(Card, { className: "rounded-3xl border-2 hover:shadow-lg transition-all", children: /*#__PURE__*/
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


      _jsxs(Card, { className: "rounded-3xl border-2", children: [/*#__PURE__*/
        _jsxs(CardHeader, { children: [/*#__PURE__*/
          _jsx(CardTitle, { children: "Application Management" }), /*#__PURE__*/
          _jsx(CardDescription, { children: "Review and approve veterinarian and NGO applications" })] }
        ), /*#__PURE__*/
        _jsx(CardContent, { children: /*#__PURE__*/
          _jsxs(Tabs, { defaultValue: "vets", className: "w-full", children: [/*#__PURE__*/
            _jsxs(TabsList, { className: "grid w-full grid-cols-2 mb-6 rounded-2xl p-1 bg-muted", children: [/*#__PURE__*/
              _jsxs(TabsTrigger, { value: "vets", className: "rounded-xl data-[state=active]:bg-white", children: [/*#__PURE__*/
                _jsx(Stethoscope, { className: "w-4 h-4 mr-2" }), "Veterinarians"] }

              ), /*#__PURE__*/
              _jsxs(TabsTrigger, { value: "ngos", className: "rounded-xl data-[state=active]:bg-white", children: [/*#__PURE__*/
                _jsx(Building2, { className: "w-4 h-4 mr-2" }), "NGOs"] }

              )] }
            ), /*#__PURE__*/

            _jsx(TabsContent, { value: "vets", className: "space-y-4", children:
              vetApplications.map((vet) => /*#__PURE__*/
              _jsx(Card, { className: "rounded-2xl border-2", children: /*#__PURE__*/
                _jsx(CardContent, { className: "p-6", children: /*#__PURE__*/
                  _jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [/*#__PURE__*/
                    _jsxs("div", { className: "flex items-start gap-4", children: [/*#__PURE__*/
                      _jsx("div", { className: "bg-blue-50 p-3 rounded-2xl", children: /*#__PURE__*/
                        _jsx(Stethoscope, { className: "w-6 h-6 text-blue-500" }) }
                      ), /*#__PURE__*/
                      _jsxs("div", { className: "flex-1", children: [/*#__PURE__*/
                        _jsxs("div", { className: "flex items-center gap-2 mb-1", children: [/*#__PURE__*/
                          _jsx("h4", { className: "font-bold text-lg", children: vet.name }),
                          getStatusBadge(vet.status)] }
                        ), /*#__PURE__*/
                        _jsx("p", { className: "text-sm text-muted-foreground mb-2", children: vet.email }), /*#__PURE__*/
                        _jsxs("div", { className: "grid md:grid-cols-2 gap-2 text-sm", children: [/*#__PURE__*/
                          _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                            _jsx(Building2, { className: "w-4 h-4 text-muted-foreground" }), /*#__PURE__*/
                            _jsx("span", { children: vet.clinicName })] }
                          ), /*#__PURE__*/
                          _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                            _jsx(FileText, { className: "w-4 h-4 text-muted-foreground" }), /*#__PURE__*/
                            _jsx("span", { children: vet.license })] }
                          ), /*#__PURE__*/
                          _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                            _jsx(MapPin, { className: "w-4 h-4 text-muted-foreground" }), /*#__PURE__*/
                            _jsx("span", { children: vet.location })] }
                          ), /*#__PURE__*/
                          _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                            _jsx(Clock, { className: "w-4 h-4 text-muted-foreground" }), /*#__PURE__*/
                            _jsx("span", { children: vet.date })] }
                          )] }
                        )] }
                      )] }
                    ),
                    vet.status === "PENDING" && /*#__PURE__*/
                    _jsxs("div", { className: "flex gap-2", children: [/*#__PURE__*/
                      _jsxs(Button, {
                        onClick: () => handleVetApproval(vet.id, "VERIFIED"),
                        className: "rounded-full bg-green-500 hover:bg-green-600", children: [/*#__PURE__*/

                        _jsx(CheckCircle, { className: "w-4 h-4 mr-2" }), "Approve"] }

                      ), /*#__PURE__*/
                      _jsxs(Button, {
                        onClick: () => handleVetApproval(vet.id, "REJECTED"),
                        variant: "outline",
                        className: "rounded-full border-2 border-red-500 text-red-500 hover:bg-red-50", children: [/*#__PURE__*/

                        _jsx(XCircle, { className: "w-4 h-4 mr-2" }), "Reject"] }

                      )] }
                    )] }

                  ) }
                ) }, vet.id
              )
              ) }
            ), /*#__PURE__*/

            _jsx(TabsContent, { value: "ngos", className: "space-y-4", children:
              ngoApplications.map((ngo) => /*#__PURE__*/
              _jsx(Card, { className: "rounded-2xl border-2", children: /*#__PURE__*/
                _jsx(CardContent, { className: "p-6", children: /*#__PURE__*/
                  _jsxs("div", { className: "flex flex-col md:flex-row md:items-center justify-between gap-4", children: [/*#__PURE__*/
                    _jsxs("div", { className: "flex items-start gap-4", children: [/*#__PURE__*/
                      _jsx("div", { className: "bg-purple-50 p-3 rounded-2xl", children: /*#__PURE__*/
                        _jsx(Building2, { className: "w-6 h-6 text-purple-500" }) }
                      ), /*#__PURE__*/
                      _jsxs("div", { className: "flex-1", children: [/*#__PURE__*/
                        _jsxs("div", { className: "flex items-center gap-2 mb-1", children: [/*#__PURE__*/
                          _jsx("h4", { className: "font-bold text-lg", children: ngo.name }),
                          getStatusBadge(ngo.status)] }
                        ), /*#__PURE__*/
                        _jsx("p", { className: "text-sm text-muted-foreground mb-2", children: ngo.email }), /*#__PURE__*/
                        _jsxs("div", { className: "grid md:grid-cols-2 gap-2 text-sm", children: [/*#__PURE__*/
                          _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                            _jsx(Building2, { className: "w-4 h-4 text-muted-foreground" }), /*#__PURE__*/
                            _jsx("span", { children: ngo.ngoName })] }
                          ), /*#__PURE__*/
                          _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                            _jsx(FileText, { className: "w-4 h-4 text-muted-foreground" }), /*#__PURE__*/
                            _jsx("span", { children: ngo.registration })] }
                          ), /*#__PURE__*/
                          _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                            _jsx(MapPin, { className: "w-4 h-4 text-muted-foreground" }), /*#__PURE__*/
                            _jsx("span", { children: ngo.location })] }
                          ), /*#__PURE__*/
                          _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                            _jsx(Clock, { className: "w-4 h-4 text-muted-foreground" }), /*#__PURE__*/
                            _jsx("span", { children: ngo.date })] }
                          )] }
                        )] }
                      )] }
                    ),
                    ngo.status === "PENDING" && /*#__PURE__*/
                    _jsxs("div", { className: "flex gap-2", children: [/*#__PURE__*/
                      _jsxs(Button, {
                        onClick: () => handleNGOApproval(ngo.id, "VERIFIED"),
                        className: "rounded-full bg-green-500 hover:bg-green-600", children: [/*#__PURE__*/

                        _jsx(CheckCircle, { className: "w-4 h-4 mr-2" }), "Approve"] }

                      ), /*#__PURE__*/
                      _jsxs(Button, {
                        onClick: () => handleNGOApproval(ngo.id, "REJECTED"),
                        variant: "outline",
                        className: "rounded-full border-2 border-red-500 text-red-500 hover:bg-red-50", children: [/*#__PURE__*/

                        _jsx(XCircle, { className: "w-4 h-4 mr-2" }), "Reject"] }

                      )] }
                    )] }

                  ) }
                ) }, ngo.id
              )
              ) }
            )] }
          ) }
        )] }
      )] }
    ));

}