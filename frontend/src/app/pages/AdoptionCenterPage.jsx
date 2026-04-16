import { useState } from "react";
import { useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Heart, MapPin, Search } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";














export function AdoptionCenterPage() {
  const navigate = useNavigate();
  const [breedFilter, setBreedFilter] = useState("all");
  const [ageFilter, setAgeFilter] = useState("all");

  const dogs = [
  {
    id: "1",
    name: "Max",
    breed: "Golden Retriever",
    age: "3 years",
    gender: "Male",
    location: "New York, NY",
    description: "Friendly and energetic, loves to play fetch",
    image: "https://images.unsplash.com/photo-1609348490161-a879e4327ae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMGRvZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjI1MjYyNXww&ixlib=rb-4.1.0&q=80&w=1080",
    vaccinated: true,
    trained: true
  },
  {
    id: "2",
    name: "Bella",
    breed: "Labrador",
    age: "2 years",
    gender: "Female",
    location: "Los Angeles, CA",
    description: "Sweet and gentle, great with kids",
    image: "https://images.unsplash.com/photo-1691366094350-7ee1e822e48a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJyYWRvciUyMHJldHJpZXZlciUyMGhhcHB5fGVufDF8fHx8MTc3NjI0MjM0NXww&ixlib=rb-4.1.0&q=80&w=1080",
    vaccinated: true,
    trained: true
  },
  {
    id: "3",
    name: "Charlie",
    breed: "Beagle",
    age: "1 year",
    gender: "Male",
    location: "Chicago, IL",
    description: "Playful puppy with lots of energy",
    image: "https://images.unsplash.com/photo-1685387714439-edef4bd70ef5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFnbGUlMjBkb2clMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzYyNDAyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    vaccinated: true,
    trained: false
  },
  {
    id: "4",
    name: "Cooper",
    breed: "German Shepherd",
    age: "4 years",
    gender: "Male",
    location: "Houston, TX",
    description: "Loyal and protective, well-trained",
    image: "https://images.unsplash.com/photo-1605725657590-b2cf0d31b1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZXJtYW4lMjBzaGVwaGVyZCUyMGRvZ3xlbnwxfHx8fDE3NzYzMDY3Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    vaccinated: true,
    trained: true
  },
  {
    id: "5",
    name: "Luna",
    breed: "Golden Retriever",
    age: "2 years",
    gender: "Female",
    location: "Seattle, WA",
    description: "Calm and loving companion",
    image: "https://images.unsplash.com/photo-1653356162039-1236e4656c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBhZG9wdGlvbiUyMHNoZWx0ZXJ8ZW58MXx8fHwxNzc2MzM1MDAxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    vaccinated: true,
    trained: true
  },
  {
    id: "6",
    name: "Rocky",
    breed: "Labrador",
    age: "5 years",
    gender: "Male",
    location: "Miami, FL",
    description: "Mature and gentle, loves swimming",
    image: "https://images.unsplash.com/photo-1583786693544-e352f898888d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNjdWUlMjBkb2clMjBzaGVsdGVyJTIwYWRvcHRpb258ZW58MXx8fHwxNzc2MzM0Njc0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    vaccinated: true,
    trained: true
  }];


  const filteredDogs = dogs.filter((dog) => {
    if (breedFilter !== "all" && dog.breed !== breedFilter) return false;
    if (ageFilter !== "all") {
      const dogAgeNum = parseInt(dog.age);
      if (ageFilter === "puppy" && dogAgeNum > 1) return false;
      if (ageFilter === "adult" && (dogAgeNum <= 1 || dogAgeNum >= 7)) return false;
      if (ageFilter === "senior" && dogAgeNum < 7) return false;
    }
    return true;
  });

  return (/*#__PURE__*/
    _jsxs("div", { className: "min-h-screen bg-gradient-to-br from-background to-muted/30", children: [/*#__PURE__*/
      _jsx(Navbar, {}), /*#__PURE__*/

      _jsxs("div", { className: "container mx-auto px-4 py-12", children: [/*#__PURE__*/
        _jsxs(motion.div, {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5 },
          className: "text-center mb-12", children: [/*#__PURE__*/

          _jsx("div", { className: "flex items-center justify-center gap-3 mb-4", children: /*#__PURE__*/
            _jsx("div", { className: "bg-gradient-to-br from-red-400 to-pink-600 p-4 rounded-2xl", children: /*#__PURE__*/
              _jsx(Heart, { className: "w-8 h-8 text-white fill-current" }) }
            ) }
          ), /*#__PURE__*/
          _jsx("h1", { className: "text-4xl md:text-5xl font-bold mb-4", children: "Dog Adoption Center" }), /*#__PURE__*/
          _jsx("p", { className: "text-xl text-muted-foreground max-w-2xl mx-auto", children: "Give a rescued dog a loving forever home. Every adoption changes a life! \uD83D\uDC3E" }

          )] }
        ), /*#__PURE__*/


        _jsx(Card, { className: "rounded-3xl border-2 mb-8 shadow-lg", children: /*#__PURE__*/
          _jsx(CardContent, { className: "p-6", children: /*#__PURE__*/
            _jsxs("div", { className: "flex flex-col md:flex-row gap-4", children: [/*#__PURE__*/
              _jsxs("div", { className: "flex-1 relative", children: [/*#__PURE__*/
                _jsx(Search, { className: "absolute left-3 top-3 w-5 h-5 text-muted-foreground" }), /*#__PURE__*/
                _jsx(Input, { placeholder: "Search by name or breed...", className: "pl-10 rounded-xl" })] }
              ), /*#__PURE__*/

              _jsxs(Select, { value: breedFilter, onValueChange: setBreedFilter, children: [/*#__PURE__*/
                _jsx(SelectTrigger, { className: "w-full md:w-48 rounded-xl", children: /*#__PURE__*/
                  _jsx(SelectValue, { placeholder: "Breed" }) }
                ), /*#__PURE__*/
                _jsxs(SelectContent, { children: [/*#__PURE__*/
                  _jsx(SelectItem, { value: "all", children: "All Breeds" }), /*#__PURE__*/
                  _jsx(SelectItem, { value: "Golden Retriever", children: "Golden Retriever" }), /*#__PURE__*/
                  _jsx(SelectItem, { value: "Labrador", children: "Labrador" }), /*#__PURE__*/
                  _jsx(SelectItem, { value: "Beagle", children: "Beagle" }), /*#__PURE__*/
                  _jsx(SelectItem, { value: "German Shepherd", children: "German Shepherd" })] }
                )] }
              ), /*#__PURE__*/

              _jsxs(Select, { value: ageFilter, onValueChange: setAgeFilter, children: [/*#__PURE__*/
                _jsx(SelectTrigger, { className: "w-full md:w-48 rounded-xl", children: /*#__PURE__*/
                  _jsx(SelectValue, { placeholder: "Age" }) }
                ), /*#__PURE__*/
                _jsxs(SelectContent, { children: [/*#__PURE__*/
                  _jsx(SelectItem, { value: "all", children: "All Ages" }), /*#__PURE__*/
                  _jsx(SelectItem, { value: "puppy", children: "Puppy (0-1 year)" }), /*#__PURE__*/
                  _jsx(SelectItem, { value: "adult", children: "Adult (2-6 years)" }), /*#__PURE__*/
                  _jsx(SelectItem, { value: "senior", children: "Senior (7+ years)" })] }
                )] }
              )] }
            ) }
          ) }
        ), /*#__PURE__*/


        _jsx("div", { className: "mb-6", children: /*#__PURE__*/
          _jsxs("p", { className: "text-muted-foreground", children: [/*#__PURE__*/
            _jsx("span", { className: "font-bold text-foreground", children: filteredDogs.length }), " dogs available for adoption"] }
          ) }
        ), /*#__PURE__*/


        _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children:
          filteredDogs.map((dog, index) => /*#__PURE__*/
          _jsx(motion.div, {

            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.4, delay: index * 0.1 }, children: /*#__PURE__*/

            _jsxs(Card, {
              onClick: () => navigate(`/adoption/${dog.id}`),
              className: "rounded-3xl border-2 overflow-hidden hover:shadow-2xl transition-all hover:scale-105 cursor-pointer group", children: [/*#__PURE__*/

              _jsxs("div", { className: "relative h-64", children: [/*#__PURE__*/
                _jsx(ImageWithFallback, {
                  src: dog.image,
                  alt: dog.name,
                  className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" }
                ), /*#__PURE__*/
                _jsxs("div", { className: "absolute top-3 right-3 flex gap-2", children: [
                  dog.vaccinated && /*#__PURE__*/
                  _jsx(Badge, { className: "bg-green-100 text-green-700 rounded-full", children: "Vaccinated" }

                  ),

                  dog.trained && /*#__PURE__*/
                  _jsx(Badge, { className: "bg-blue-100 text-blue-700 rounded-full", children: "Trained" }

                  )] }

                ), /*#__PURE__*/
                _jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" })] }
              ), /*#__PURE__*/
              _jsxs(CardContent, { className: "p-6", children: [/*#__PURE__*/
                _jsxs("div", { className: "flex items-start justify-between mb-2", children: [/*#__PURE__*/
                  _jsxs("div", { children: [/*#__PURE__*/
                    _jsx("h3", { className: "text-2xl font-bold mb-1", children: dog.name }), /*#__PURE__*/
                    _jsx("p", { className: "text-muted-foreground", children: dog.breed })] }
                  ), /*#__PURE__*/
                  _jsx("button", { className: "p-3 bg-muted rounded-2xl hover:bg-red-50 hover:text-red-500 transition-colors", children: /*#__PURE__*/
                    _jsx(Heart, { className: "w-5 h-5" }) }
                  )] }
                ), /*#__PURE__*/
                _jsxs("div", { className: "flex items-center gap-4 text-sm text-muted-foreground mb-3", children: [/*#__PURE__*/
                  _jsx("span", { children: dog.age }), /*#__PURE__*/
                  _jsx("span", { children: "\u2022" }), /*#__PURE__*/
                  _jsx("span", { children: dog.gender })] }
                ), /*#__PURE__*/
                _jsxs("div", { className: "flex items-center gap-1 text-sm text-muted-foreground mb-4", children: [/*#__PURE__*/
                  _jsx(MapPin, { className: "w-4 h-4" }), /*#__PURE__*/
                  _jsx("span", { children: dog.location })] }
                ), /*#__PURE__*/
                _jsx("p", { className: "text-sm text-muted-foreground mb-4", children: dog.description }), /*#__PURE__*/
                _jsxs(Button, { className: "w-full rounded-full bg-gradient-to-r from-primary to-accent", children: [/*#__PURE__*/
                  _jsx(Heart, { className: "w-4 h-4 mr-2" }), "Learn More"] }

                )] }
              )] }
            ) }, dog.id
          )
          ) }
        ),

        filteredDogs.length === 0 && /*#__PURE__*/
        _jsxs("div", { className: "text-center py-20", children: [/*#__PURE__*/
          _jsx(Heart, { className: "w-16 h-16 text-muted-foreground mx-auto mb-4" }), /*#__PURE__*/
          _jsx("h3", { className: "text-2xl font-bold mb-2", children: "No paws found nearby \uD83D\uDC3E" }), /*#__PURE__*/
          _jsx("p", { className: "text-muted-foreground", children: "Try adjusting your filters" })] }
        )] }

      )] }
    ));

}