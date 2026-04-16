import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import { Search, MapPin, Stethoscope, Building2, Scissors, CheckCircle, Phone, Navigation } from "lucide-react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";














export function MapSearchPage() {
  const [selectedFilters, setSelectedFilters] = useState(["vets", "ngos", "services", "rescues"]);

  const results = [
  { id: "1", name: "Pet Care Veterinary", type: "vets", distance: "0.5 km", address: "123 Main St, NY", phone: "+1 555-0101", verified: true, rating: 4.8 },
  { id: "2", name: "Animal Rescue Foundation", type: "ngos", distance: "1.2 km", address: "456 Oak Ave, NY", phone: "+1 555-0102", verified: true, rating: 4.9 },
  { id: "3", name: "Paws Grooming Spa", type: "services", distance: "0.8 km", address: "789 Elm St, NY", phone: "+1 555-0103", verified: true, rating: 4.7 },
  { id: "4", name: "City Animal Clinic", type: "vets", distance: "2.1 km", address: "321 Park Rd, NY", phone: "+1 555-0104", verified: true, rating: 4.6 }];


  const getTypeConfig = (type) => {
    const configs = {
      vets: { icon: Stethoscope, label: "Vet", color: "bg-blue-100 text-blue-700" },
      ngos: { icon: Building2, label: "NGO", color: "bg-purple-100 text-purple-700" },
      services: { icon: Scissors, label: "Service", color: "bg-pink-100 text-pink-700" },
      rescues: { icon: MapPin, label: "Rescue", color: "bg-red-100 text-red-700" }
    };
    return configs[type];
  };

  const toggleFilter = (filter) => {
    setSelectedFilters((prev) =>
    prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  const filteredResults = results.filter((r) => selectedFilters.includes(r.type));

  return (/*#__PURE__*/
    _jsxs("div", { className: "min-h-screen bg-gradient-to-br from-background to-muted/30", children: [/*#__PURE__*/
      _jsx(Navbar, {}), /*#__PURE__*/

      _jsxs("div", { className: "h-[calc(100vh-80px)] flex", children: [/*#__PURE__*/

        _jsxs("div", { className: "w-full md:w-96 flex flex-col bg-white border-r border-border overflow-hidden", children: [/*#__PURE__*/

          _jsx("div", { className: "p-4 border-b border-border", children: /*#__PURE__*/
            _jsxs("div", { className: "relative", children: [/*#__PURE__*/
              _jsx(Search, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
              _jsx(Input, { placeholder: "Search location...", className: "pl-10 rounded-xl" })] }
            ) }
          ), /*#__PURE__*/


          _jsxs("div", { className: "p-4 border-b border-border", children: [/*#__PURE__*/
            _jsx("h3", { className: "font-bold mb-3", children: "Filters" }), /*#__PURE__*/
            _jsx("div", { className: "space-y-3", children:
              ["vets", "ngos", "services", "rescues"].map((filter) => {
                const config = getTypeConfig(filter);
                const Icon = config.icon;
                return (/*#__PURE__*/
                  _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                    _jsx(Checkbox, {
                      id: filter,
                      checked: selectedFilters.includes(filter),
                      onCheckedChange: () => toggleFilter(filter) }
                    ), /*#__PURE__*/
                    _jsxs(Label, { htmlFor: filter, className: "flex items-center gap-2 cursor-pointer", children: [/*#__PURE__*/
                      _jsx(Icon, { className: "w-4 h-4" }),
                      config.label, "s"] }
                    )] }, filter
                  ));

              }) }
            )] }
          ), /*#__PURE__*/


          _jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-3", children: [/*#__PURE__*/
            _jsxs("h3", { className: "font-bold mb-3", children: [filteredResults.length, " Results Found"] }),
            filteredResults.map((result) => {
              const config = getTypeConfig(result.type);
              const Icon = config.icon;
              return (/*#__PURE__*/
                _jsx(Card, { className: "rounded-2xl border-2 hover:shadow-lg transition-all cursor-pointer", children: /*#__PURE__*/
                  _jsxs(CardContent, { className: "p-4", children: [/*#__PURE__*/
                    _jsxs("div", { className: "flex items-start justify-between mb-2", children: [/*#__PURE__*/
                      _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                        _jsx("h4", { className: "font-bold", children: result.name }),
                        result.verified && /*#__PURE__*/
                        _jsx(CheckCircle, { className: "w-4 h-4 text-green-500" })] }

                      ), /*#__PURE__*/
                      _jsxs(Badge, { className: `${config.color} rounded-full`, children: [/*#__PURE__*/
                        _jsx(Icon, { className: "w-3 h-3 mr-1" }),
                        config.label] }
                      )] }
                    ), /*#__PURE__*/
                    _jsxs("div", { className: "space-y-1 text-sm text-muted-foreground mb-3", children: [/*#__PURE__*/
                      _jsxs("div", { className: "flex items-center gap-1", children: [/*#__PURE__*/
                        _jsx(MapPin, { className: "w-4 h-4" }), /*#__PURE__*/
                        _jsx("span", { children: result.address })] }
                      ), /*#__PURE__*/
                      _jsxs("div", { className: "flex items-center gap-1", children: [/*#__PURE__*/
                        _jsx(Phone, { className: "w-4 h-4" }), /*#__PURE__*/
                        _jsx("span", { children: result.phone })] }
                      ), /*#__PURE__*/
                      _jsxs("div", { className: "flex items-center gap-2", children: [/*#__PURE__*/
                        _jsx("span", { className: "text-yellow-500", children: "\u2605" }), /*#__PURE__*/
                        _jsx("span", { children: result.rating }), /*#__PURE__*/
                        _jsx("span", { children: "\u2022" }), /*#__PURE__*/
                        _jsxs("span", { children: [result.distance, " away"] })] }
                      )] }
                    ), /*#__PURE__*/
                    _jsxs(Button, { size: "sm", className: "w-full rounded-full bg-gradient-to-r from-primary to-accent", children: [/*#__PURE__*/
                      _jsx(Navigation, { className: "w-4 h-4 mr-2" }), "Get Directions"] }

                    )] }
                  ) }, result.id
                ));

            })] }
          )] }
        ), /*#__PURE__*/


        _jsx("div", { className: "hidden md:flex flex-1 bg-muted/30 items-center justify-center relative", children: /*#__PURE__*/
          _jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /*#__PURE__*/
            _jsxs("div", { className: "text-center p-12 bg-white rounded-3xl shadow-xl max-w-md", children: [/*#__PURE__*/
              _jsx(MapPin, { className: "w-16 h-16 text-primary mx-auto mb-4" }), /*#__PURE__*/
              _jsx("h3", { className: "text-2xl font-bold mb-2", children: "Interactive Map" }), /*#__PURE__*/
              _jsx("p", { className: "text-muted-foreground mb-4", children: "In a production environment, this would show an interactive map with paw-shaped markers for each location" }

              ), /*#__PURE__*/
              _jsx("div", { className: "flex flex-wrap gap-2 justify-center", children:
                ["vets", "ngos", "services"].map((type) => {
                  const config = getTypeConfig(type);
                  const Icon = config.icon;
                  return (/*#__PURE__*/
                    _jsxs(Badge, { className: `${config.color} rounded-full px-3 py-1`, children: [/*#__PURE__*/
                      _jsx(Icon, { className: "w-3 h-3 mr-1" }),
                      config.label, " Markers"] }, type
                    ));

                }) }
              )] }
            ) }
          ) }
        )] }
      )] }
    ));

}