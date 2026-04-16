import { useParams, useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { ArrowLeft, Heart, MapPin, Calendar, Syringe, GraduationCap, Shield, Phone, Mail } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";
import { toast } from "sonner";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function DogDetailPage() {
  const { dogId } = useParams();
  const navigate = useNavigate();

  // Mock dog data - in production this would come from API/database
  const dog = {
    id: dogId,
    name: "Max",
    breed: "Golden Retriever",
    age: "3 years",
    gender: "Male",
    weight: "32 kg",
    color: "Golden",
    location: "New York, NY",
    description: "Max is a beautiful Golden Retriever with a heart of gold. He's friendly, energetic, and loves to play fetch. He gets along great with children and other pets. Max was rescued from a shelter where he waited patiently for his forever home. He's fully vaccinated, neutered, and trained. Max loves long walks, swimming, and cuddling on the couch.",
    image: "https://images.unsplash.com/photo-1609348490161-a879e4327ae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMGRvZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjI1MjYyNXww&ixlib=rb-4.1.0&q=80&w=1080",
    vaccinated: true,
    trained: true,
    neutered: true,
    goodWithKids: true,
    goodWithPets: true,
    rescueDate: "2026-01-15",
    organization: "Animal Rescue Foundation",
    contactPhone: "+1 (555) 123-4567",
    contactEmail: "adopt@rescuefoundation.org"
  };

  const handleAdopt = () => {
    toast.success(`Adoption request sent for ${dog.name}! We'll contact you soon 🐾`);
  };

  return (/*#__PURE__*/
    _jsxs("div", { className: "min-h-screen bg-gradient-to-br from-background to-muted/30", children: [/*#__PURE__*/
      _jsx(Navbar, {}), /*#__PURE__*/

      _jsxs("div", { className: "container mx-auto px-4 py-12", children: [/*#__PURE__*/
        _jsxs(Button, {
          variant: "ghost",
          onClick: () => navigate("/adoption"),
          className: "mb-6 rounded-full", children: [/*#__PURE__*/

          _jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }), "Back to Adoption Center"] }

        ), /*#__PURE__*/

        _jsxs("div", { className: "grid lg:grid-cols-2 gap-8", children: [/*#__PURE__*/

          _jsx(motion.div, {
            initial: { opacity: 0, x: -20 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5 }, children: /*#__PURE__*/

            _jsx(Card, { className: "rounded-3xl border-2 overflow-hidden shadow-xl", children: /*#__PURE__*/
              _jsxs("div", { className: "relative", children: [/*#__PURE__*/
                _jsx(ImageWithFallback, {
                  src: dog.image,
                  alt: dog.name,
                  className: "w-full h-[500px] object-cover" }
                ), /*#__PURE__*/
                _jsx("button", { className: "absolute top-4 right-4 p-4 bg-white rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all shadow-lg", children: /*#__PURE__*/
                  _jsx(Heart, { className: "w-6 h-6" }) }
                )] }
              ) }
            ) }
          ), /*#__PURE__*/


          _jsxs(motion.div, {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5 },
            className: "space-y-6", children: [/*#__PURE__*/

            _jsxs("div", { children: [/*#__PURE__*/
              _jsx("h1", { className: "text-5xl font-bold mb-2", children: dog.name }), /*#__PURE__*/
              _jsx("p", { className: "text-2xl text-muted-foreground mb-4", children: dog.breed }), /*#__PURE__*/

              _jsxs("div", { className: "flex flex-wrap gap-2 mb-6", children: [
                dog.vaccinated && /*#__PURE__*/
                _jsxs(Badge, { className: "bg-green-100 text-green-700 rounded-full px-3 py-1", children: [/*#__PURE__*/
                  _jsx(Syringe, { className: "w-3 h-3 mr-1" }), "Vaccinated"] }

                ),

                dog.trained && /*#__PURE__*/
                _jsxs(Badge, { className: "bg-blue-100 text-blue-700 rounded-full px-3 py-1", children: [/*#__PURE__*/
                  _jsx(GraduationCap, { className: "w-3 h-3 mr-1" }), "Trained"] }

                ),

                dog.neutered && /*#__PURE__*/
                _jsxs(Badge, { className: "bg-purple-100 text-purple-700 rounded-full px-3 py-1", children: [/*#__PURE__*/
                  _jsx(Shield, { className: "w-3 h-3 mr-1" }), "Neutered"] }

                )] }

              ), /*#__PURE__*/

              _jsxs("div", { className: "flex items-center gap-2 text-muted-foreground mb-6", children: [/*#__PURE__*/
                _jsx(MapPin, { className: "w-5 h-5" }), /*#__PURE__*/
                _jsx("span", { children: dog.location })] }
              )] }
            ), /*#__PURE__*/

            _jsx(Card, { className: "rounded-3xl border-2", children: /*#__PURE__*/
              _jsxs(CardContent, { className: "p-6", children: [/*#__PURE__*/
                _jsx("h3", { className: "font-bold text-xl mb-4", children: "Quick Facts" }), /*#__PURE__*/
                _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [/*#__PURE__*/
                  _jsxs("div", { children: [/*#__PURE__*/
                    _jsx("p", { className: "text-sm text-muted-foreground", children: "Age" }), /*#__PURE__*/
                    _jsx("p", { className: "font-semibold", children: dog.age })] }
                  ), /*#__PURE__*/
                  _jsxs("div", { children: [/*#__PURE__*/
                    _jsx("p", { className: "text-sm text-muted-foreground", children: "Gender" }), /*#__PURE__*/
                    _jsx("p", { className: "font-semibold", children: dog.gender })] }
                  ), /*#__PURE__*/
                  _jsxs("div", { children: [/*#__PURE__*/
                    _jsx("p", { className: "text-sm text-muted-foreground", children: "Weight" }), /*#__PURE__*/
                    _jsx("p", { className: "font-semibold", children: dog.weight })] }
                  ), /*#__PURE__*/
                  _jsxs("div", { children: [/*#__PURE__*/
                    _jsx("p", { className: "text-sm text-muted-foreground", children: "Color" }), /*#__PURE__*/
                    _jsx("p", { className: "font-semibold", children: dog.color })] }
                  ), /*#__PURE__*/
                  _jsxs("div", { children: [/*#__PURE__*/
                    _jsx("p", { className: "text-sm text-muted-foreground", children: "Good with Kids" }), /*#__PURE__*/
                    _jsx("p", { className: "font-semibold", children: dog.goodWithKids ? "Yes" : "No" })] }
                  ), /*#__PURE__*/
                  _jsxs("div", { children: [/*#__PURE__*/
                    _jsx("p", { className: "text-sm text-muted-foreground", children: "Good with Pets" }), /*#__PURE__*/
                    _jsx("p", { className: "font-semibold", children: dog.goodWithPets ? "Yes" : "No" })] }
                  )] }
                )] }
              ) }
            ), /*#__PURE__*/

            _jsx(Card, { className: "rounded-3xl border-2", children: /*#__PURE__*/
              _jsxs(CardContent, { className: "p-6", children: [/*#__PURE__*/
                _jsxs("h3", { className: "font-bold text-xl mb-4", children: ["About ", dog.name] }), /*#__PURE__*/
                _jsx("p", { className: "text-muted-foreground leading-relaxed", children: dog.description })] }
              ) }
            ), /*#__PURE__*/

            _jsx(Card, { className: "rounded-3xl border-2", children: /*#__PURE__*/
              _jsxs(CardContent, { className: "p-6", children: [/*#__PURE__*/
                _jsx("h3", { className: "font-bold text-xl mb-4", children: "Rescue Information" }), /*#__PURE__*/
                _jsxs("div", { className: "space-y-3", children: [/*#__PURE__*/
                  _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
                    _jsx(Calendar, { className: "w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsxs("div", { children: [/*#__PURE__*/
                      _jsx("p", { className: "text-sm text-muted-foreground", children: "Rescue Date" }), /*#__PURE__*/
                      _jsx("p", { className: "font-semibold", children: dog.rescueDate })] }
                    )] }
                  ), /*#__PURE__*/
                  _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
                    _jsx(Shield, { className: "w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                    _jsxs("div", { children: [/*#__PURE__*/
                      _jsx("p", { className: "text-sm text-muted-foreground", children: "Organization" }), /*#__PURE__*/
                      _jsx("p", { className: "font-semibold", children: dog.organization })] }
                    )] }
                  )] }
                )] }
              ) }
            ), /*#__PURE__*/

            _jsx(Card, { className: "rounded-3xl border-2 bg-gradient-to-br from-primary/10 to-accent/10", children: /*#__PURE__*/
              _jsxs(CardContent, { className: "p-6", children: [/*#__PURE__*/
                _jsx("h3", { className: "font-bold text-xl mb-4", children: "Contact to Adopt" }), /*#__PURE__*/
                _jsxs("div", { className: "space-y-3 mb-4", children: [/*#__PURE__*/
                  _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
                    _jsx(Phone, { className: "w-5 h-5 text-primary" }), /*#__PURE__*/
                    _jsx("span", { children: dog.contactPhone })] }
                  ), /*#__PURE__*/
                  _jsxs("div", { className: "flex items-center gap-3", children: [/*#__PURE__*/
                    _jsx(Mail, { className: "w-5 h-5 text-primary" }), /*#__PURE__*/
                    _jsx("span", { children: dog.contactEmail })] }
                  )] }
                ), /*#__PURE__*/
                _jsxs(Button, {
                  onClick: handleAdopt,
                  size: "lg",
                  className: "w-full rounded-full bg-gradient-to-r from-primary to-accent hover:shadow-2xl transition-all", children: [/*#__PURE__*/

                  _jsx(Heart, { className: "w-5 h-5 mr-2" }), "Adopt ",
                  dog.name] }
                )] }
              ) }
            )] }
          )] }
        )] }
      )] }
    ));

}