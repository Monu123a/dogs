import { useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Navbar } from "../components/Navbar";
import { PawBackground } from "../components/PawBackground";
import { motion } from "motion/react";
import {
  Heart,
  MapPin,
  Stethoscope,
  Building2,
  AlertCircle,
  Scissors,
  ShoppingBag,
  PawPrint,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Instagram } from
"lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";

export function LandingPage() {
  const navigate = useNavigate();

  const features = [
  {
    icon: Stethoscope,
    title: "Nearby Vets",
    description: "Find verified veterinarians near you for immediate pet care",
    image: "https://images.unsplash.com/photo-1644675272883-0c4d582528d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJpYW4lMjBjYXJpbmclMjBkb2clMjBjbGluaWN8ZW58MXx8fHwxNzc2MzM0NjczfDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-blue-400 to-blue-600"
  },
  {
    icon: Building2,
    title: "NGO Network",
    description: "Connect with animal welfare organizations ready to help",
    image: "https://images.unsplash.com/photo-1582553391226-a52bd96887f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBjaGFyaXR5JTIwdm9sdW50ZWVyJTIwaGVscGluZ3xlbnwxfHx8fDE3NzYzMzQ2NzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-green-400 to-green-600"
  },
  {
    icon: AlertCircle,
    title: "Rescue Support",
    description: "Report and track rescue cases with real-time updates",
    image: "https://images.unsplash.com/photo-1583786693544-e352f898888d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNjdWUlMjBkb2clMjBzaGVsdGVyJTIwYWRvcHRpb258ZW58MXx8fHwxNzc2MzM0Njc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-red-400 to-red-600"
  },
  {
    icon: Scissors,
    title: "Pet Services",
    description: "Book grooming, training, and other pet care services",
    image: "https://images.unsplash.com/photo-1757553532952-401e0b0e9386?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBncm9vbWluZyUyMHBldCUyMHNlcnZpY2V8ZW58MXx8fHwxNzc2MzM0Njc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    color: "from-purple-400 to-purple-600"
  }];


  const stats = [
  { number: "10,000+", label: "Rescued Dogs" },
  { number: "500+", label: "Verified Vets" },
  { number: "200+", label: "NGO Partners" },
  { number: "50,000+", label: "Happy Families" }];


  return (/*#__PURE__*/
    _jsxs("div", { className: "min-h-screen bg-gradient-to-b from-background to-muted/30 relative overflow-hidden", children: [/*#__PURE__*/
      _jsx(PawBackground, {}), /*#__PURE__*/

      _jsxs("div", { className: "relative z-10", children: [/*#__PURE__*/
        _jsx(Navbar, { transparent: true }), /*#__PURE__*/


        _jsx("section", { className: "container mx-auto px-4 py-20 md:py-32", children: /*#__PURE__*/
          _jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [/*#__PURE__*/
            _jsxs(motion.div, {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.6 }, children: [/*#__PURE__*/

              _jsxs("div", { className: "inline-flex items-center gap-2 bg-accent/50 px-4 py-2 rounded-full mb-6", children: [/*#__PURE__*/
                _jsx(PawPrint, { className: "w-4 h-4 text-primary" }), /*#__PURE__*/
                _jsx("span", { className: "text-sm font-medium text-primary", children: "Every Paw Deserves Love" })] }
              ), /*#__PURE__*/

              _jsxs("h1", { className: "text-5xl md:text-7xl font-bold mb-6 leading-tight", children: ["Find Help for",
                " ", /*#__PURE__*/
                _jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary", children: "Every Paw" }

                ), " ", "Nearby"] }

              ), /*#__PURE__*/

              _jsx("p", { className: "text-xl text-muted-foreground mb-8 leading-relaxed", children: "Connect with vets, NGOs, and rescue services instantly. Because every furry friend deserves a chance at happiness." }

              ), /*#__PURE__*/

              _jsxs("div", { className: "flex flex-wrap gap-4", children: [/*#__PURE__*/
                _jsxs(Button, {
                  size: "lg",
                  onClick: () => navigate("/map"),
                  className: "rounded-full bg-gradient-to-r from-primary to-accent hover:shadow-2xl hover:scale-105 transition-all text-lg px-8", children: [/*#__PURE__*/

                  _jsx(MapPin, { className: "w-5 h-5 mr-2" }), "Find Help"] }

                ), /*#__PURE__*/
                _jsxs(Button, {
                  size: "lg",
                  variant: "outline",
                  onClick: () => navigate("/rescue"),
                  className: "rounded-full border-2 border-primary hover:bg-primary/10 text-lg px-8 hover:scale-105 transition-all", children: [/*#__PURE__*/

                  _jsx(AlertCircle, { className: "w-5 h-5 mr-2" }), "Report Rescue"] }

                )] }
              )] }
            ), /*#__PURE__*/

            _jsxs(motion.div, {
              initial: { opacity: 0, scale: 0.9 },
              animate: { opacity: 1, scale: 1 },
              transition: { duration: 0.6, delay: 0.2 },
              className: "relative", children: [/*#__PURE__*/

              _jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/30 rounded-[3rem] blur-3xl" }), /*#__PURE__*/
              _jsxs("div", { className: "relative bg-white rounded-[3rem] overflow-hidden shadow-2xl", children: [/*#__PURE__*/
                _jsx(ImageWithFallback, {
                  src: "https://images.unsplash.com/photo-1609348490161-a879e4327ae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMGRvZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjI1MjYyNXww&ixlib=rb-4.1.0&q=80&w=1080",
                  alt: "Happy dog",
                  className: "w-full h-[500px] object-cover" }
                ), /*#__PURE__*/
                _jsx("div", { className: "absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-8", children: /*#__PURE__*/
                  _jsxs("div", { className: "flex items-center gap-3 text-white", children: [/*#__PURE__*/
                    _jsx(Heart, { className: "w-6 h-6 fill-current" }), /*#__PURE__*/
                    _jsx("span", { className: "font-semibold text-lg", children: "Join the rescue mission today!" })] }
                  ) }
                )] }
              )] }
            )] }
          ) }
        ), /*#__PURE__*/


        _jsx("section", { className: "container mx-auto px-4 py-12", children: /*#__PURE__*/
          _jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children:
            stats.map((stat, index) => /*#__PURE__*/
            _jsx(motion.div, {

              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              transition: { duration: 0.5, delay: index * 0.1 },
              viewport: { once: true }, children: /*#__PURE__*/

              _jsx(Card, { className: "text-center bg-white/80 backdrop-blur-sm border-2 hover:shadow-lg transition-all hover:scale-105 rounded-3xl", children: /*#__PURE__*/
                _jsxs(CardContent, { className: "pt-6", children: [/*#__PURE__*/
                  _jsx("div", { className: "text-4xl font-bold text-primary mb-2", children: stat.number }), /*#__PURE__*/
                  _jsx("div", { className: "text-muted-foreground font-medium", children: stat.label })] }
                ) }
              ) }, stat.label
            )
            ) }
          ) }
        ), /*#__PURE__*/


        _jsxs("section", { className: "container mx-auto px-4 py-20", children: [/*#__PURE__*/
          _jsxs(motion.div, {
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            viewport: { once: true },
            className: "text-center mb-16", children: [/*#__PURE__*/

            _jsxs("h2", { className: "text-4xl md:text-5xl font-bold mb-4", children: ["Everything You Need to",
              " ", /*#__PURE__*/
              _jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary", children: "Help Paws" }

              )] }
            ), /*#__PURE__*/
            _jsx("p", { className: "text-xl text-muted-foreground max-w-2xl mx-auto", children: "Our platform connects you with the right resources at the right time" }

            )] }
          ), /*#__PURE__*/

          _jsx("div", { className: "grid md:grid-cols-2 gap-8", children:
            features.map((feature, index) => {
              const Icon = feature.icon;
              return (/*#__PURE__*/
                _jsx(motion.div, {

                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: index * 0.1 },
                  viewport: { once: true }, children: /*#__PURE__*/

                  _jsxs(Card, { className: "overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] rounded-3xl border-2", children: [/*#__PURE__*/
                    _jsxs("div", { className: "relative h-48 overflow-hidden", children: [/*#__PURE__*/
                      _jsx(ImageWithFallback, {
                        src: feature.image,
                        alt: feature.title,
                        className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" }
                      ), /*#__PURE__*/
                      _jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${feature.color} opacity-40 group-hover:opacity-30 transition-opacity` }), /*#__PURE__*/
                      _jsx("div", { className: "absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow-lg", children: /*#__PURE__*/
                        _jsx(Icon, { className: "w-6 h-6 text-primary" }) }
                      )] }
                    ), /*#__PURE__*/
                    _jsxs(CardContent, { className: "p-6", children: [/*#__PURE__*/
                      _jsx("h3", { className: "text-2xl font-bold mb-2", children: feature.title }), /*#__PURE__*/
                      _jsx("p", { className: "text-muted-foreground", children: feature.description })] }
                    )] }
                  ) }, feature.title
                ));

            }) }
          )] }
        ), /*#__PURE__*/


        _jsx("section", { className: "container mx-auto px-4 py-20", children: /*#__PURE__*/
          _jsx(motion.div, {
            initial: { opacity: 0, scale: 0.95 },
            whileInView: { opacity: 1, scale: 1 },
            transition: { duration: 0.6 },
            viewport: { once: true }, children: /*#__PURE__*/

            _jsxs(Card, { className: "bg-gradient-to-br from-primary via-accent to-secondary p-12 md:p-16 text-center rounded-[3rem] border-0 shadow-2xl relative overflow-hidden", children: [/*#__PURE__*/
              _jsx("div", { className: "absolute inset-0 opacity-10", children: /*#__PURE__*/
                _jsx(PawBackground, {}) }
              ), /*#__PURE__*/
              _jsxs("div", { className: "relative z-10", children: [/*#__PURE__*/
                _jsx(PawPrint, { className: "w-16 h-16 text-white mx-auto mb-6 opacity-80" }), /*#__PURE__*/
                _jsx("h2", { className: "text-4xl md:text-5xl font-bold text-white mb-6", children: "Ready to Make a Difference?" }

                ), /*#__PURE__*/
                _jsx("p", { className: "text-xl text-white/90 mb-8 max-w-2xl mx-auto", children: "Join thousands of animal lovers helping rescue and care for pets in need" }

                ), /*#__PURE__*/
                _jsxs("div", { className: "flex flex-wrap gap-4 justify-center", children: [/*#__PURE__*/
                  _jsxs(Button, {
                    size: "lg",
                    onClick: () => navigate("/signup"),
                    className: "rounded-full bg-white text-primary hover:bg-white/90 text-lg px-8 shadow-xl hover:shadow-2xl hover:scale-105 transition-all", children: [/*#__PURE__*/

                    _jsx(Heart, { className: "w-5 h-5 mr-2" }), "Join Now"] }

                  ), /*#__PURE__*/
                  _jsxs(Button, {
                    size: "lg",
                    variant: "outline",
                    onClick: () => navigate("/adoption"),
                    className: "rounded-full border-2 border-white text-white hover:bg-white/20 text-lg px-8 hover:scale-105 transition-all", children: [/*#__PURE__*/

                    _jsx(ShoppingBag, { className: "w-5 h-5 mr-2" }), "Adopt a Friend"] }

                  )] }
                )] }
              )] }
            ) }
          ) }
        ), /*#__PURE__*/


        _jsx("footer", { className: "bg-secondary text-white mt-20", children: /*#__PURE__*/
          _jsxs("div", { className: "container mx-auto px-4 py-12", children: [/*#__PURE__*/
            _jsxs("div", { className: "grid md:grid-cols-4 gap-8 mb-8", children: [/*#__PURE__*/
              _jsxs("div", { children: [/*#__PURE__*/
                _jsxs("div", { className: "flex items-center gap-2 mb-4", children: [/*#__PURE__*/
                  _jsx("div", { className: "bg-primary p-2 rounded-xl", children: /*#__PURE__*/
                    _jsx(PawPrint, { className: "w-6 h-6 text-white" }) }
                  ), /*#__PURE__*/
                  _jsx("span", { className: "font-bold text-xl", children: "PawRescue" })] }
                ), /*#__PURE__*/
                _jsx("p", { className: "text-white/80", children: "Every paw matters. Every life counts." })] }
              ), /*#__PURE__*/

              _jsxs("div", { children: [/*#__PURE__*/
                _jsx("h4", { className: "font-bold mb-4", children: "Quick Links" }), /*#__PURE__*/
                _jsxs("ul", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx("li", { children: /*#__PURE__*/_jsx("a", { href: "/map", className: "text-white/80 hover:text-white transition-colors", children: "Find Help" }) }), /*#__PURE__*/
                  _jsx("li", { children: /*#__PURE__*/_jsx("a", { href: "/rescue", className: "text-white/80 hover:text-white transition-colors", children: "Report Rescue" }) }), /*#__PURE__*/
                  _jsx("li", { children: /*#__PURE__*/_jsx("a", { href: "/adoption", className: "text-white/80 hover:text-white transition-colors", children: "Adoption" }) }), /*#__PURE__*/
                  _jsx("li", { children: /*#__PURE__*/_jsx("a", { href: "/marketplace", className: "text-white/80 hover:text-white transition-colors", children: "Marketplace" }) })] }
                )] }
              ), /*#__PURE__*/

              _jsxs("div", { children: [/*#__PURE__*/
                _jsx("h4", { className: "font-bold mb-4", children: "For Professionals" }), /*#__PURE__*/
                _jsxs("ul", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsx("li", { children: /*#__PURE__*/_jsx("a", { href: "/register/vet", className: "text-white/80 hover:text-white transition-colors", children: "Register as Vet" }) }), /*#__PURE__*/
                  _jsx("li", { children: /*#__PURE__*/_jsx("a", { href: "/register/ngo", className: "text-white/80 hover:text-white transition-colors", children: "Register NGO" }) }), /*#__PURE__*/
                  _jsx("li", { children: /*#__PURE__*/_jsx("a", { href: "/dashboard/admin", className: "text-white/80 hover:text-white transition-colors", children: "Admin Panel" }) })] }
                )] }
              ), /*#__PURE__*/

              _jsxs("div", { children: [/*#__PURE__*/
                _jsx("h4", { className: "font-bold mb-4", children: "Contact Us" }), /*#__PURE__*/
                _jsxs("ul", { className: "space-y-2", children: [/*#__PURE__*/
                  _jsxs("li", { className: "flex items-center gap-2 text-white/80", children: [/*#__PURE__*/
                    _jsx(Phone, { className: "w-4 h-4" }), /*#__PURE__*/
                    _jsx("span", { children: "+1 (555) 123-4567" })] }
                  ), /*#__PURE__*/
                  _jsxs("li", { className: "flex items-center gap-2 text-white/80", children: [/*#__PURE__*/
                    _jsx(Mail, { className: "w-4 h-4" }), /*#__PURE__*/
                    _jsx("span", { children: "help@pawrescue.com" })] }
                  ), /*#__PURE__*/
                  _jsxs("li", { className: "flex gap-3 mt-4", children: [/*#__PURE__*/
                    _jsx("a", { href: "#", className: "bg-white/20 p-2 rounded-lg hover:bg-white/30 transition-colors", children: /*#__PURE__*/
                      _jsx(Facebook, { className: "w-5 h-5" }) }
                    ), /*#__PURE__*/
                    _jsx("a", { href: "#", className: "bg-white/20 p-2 rounded-lg hover:bg-white/30 transition-colors", children: /*#__PURE__*/
                      _jsx(Twitter, { className: "w-5 h-5" }) }
                    ), /*#__PURE__*/
                    _jsx("a", { href: "#", className: "bg-white/20 p-2 rounded-lg hover:bg-white/30 transition-colors", children: /*#__PURE__*/
                      _jsx(Instagram, { className: "w-5 h-5" }) }
                    )] }
                  )] }
                )] }
              )] }
            ), /*#__PURE__*/

            _jsx("div", { className: "border-t border-white/20 pt-8 text-center text-white/60", children: /*#__PURE__*/
              _jsx("p", { children: "\xA9 2026 PawRescue. All rights reserved. Made with \u2764\uFE0F for animals." }) }
            )] }
          ) }
        )] }
      )] }
    ));

}