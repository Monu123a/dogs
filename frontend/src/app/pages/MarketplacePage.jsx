import { useState } from "react";
import { Navbar } from "../components/Navbar";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet";
import { Heart, ShoppingCart, Plus, Minus, X } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";
import { toast } from "sonner";import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";























export function MarketplacePage() {
  const [cart, setCart] = useState([]);

  const dogs = [
  { id: "1", name: "Max", breed: "Golden Retriever", age: "3 years", location: "New York, NY", image: "https://images.unsplash.com/photo-1609348490161-a879e4327ae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGdvbGRlbiUyMHJldHJpZXZlciUyMGRvZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3NjI1MjYyNXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "2", name: "Bella", breed: "Labrador", age: "2 years", location: "Los Angeles, CA", image: "https://images.unsplash.com/photo-1691366094350-7ee1e822e48a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWJyYWRvciUyMHJldHJpZXZlciUyMGhhcHB5fGVufDF8fHx8MTc3NjI0MjM0NXww&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "3", name: "Charlie", breed: "Beagle", age: "1 year", location: "Chicago, IL", image: "https://images.unsplash.com/photo-1685387714439-edef4bd70ef5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFnbGUlMjBkb2clMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzYyNDAyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "4", name: "Cooper", breed: "German Shepherd", age: "4 years", location: "Houston, TX", image: "https://images.unsplash.com/photo-1605725657590-b2cf0d31b1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZXJtYW4lMjBzaGVwaGVyZCUyMGRvZ3xlbnwxfHx8fDE3NzYzMDY3Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080" }];


  const products = [
  { id: "p1", name: "Premium Dog Food - 10kg", price: 45.99, category: "Food", image: "https://images.unsplash.com/photo-1764249453855-2e575db33354?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBmb29kJTIwcGV0JTIwc3VwcGxpZXN8ZW58MXx8fHwxNzc2MzM1MDAxfDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "p2", name: "Dog Collar & Leash Set", price: 24.99, category: "Accessories", image: "https://images.unsplash.com/photo-1583786693544-e352f898888d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNjdWUlMjBkb2clMjBzaGVsdGVyJTIwYWRvcHRpb258ZW58MXx8fHwxNzc2MzM0Njc0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "p3", name: "Pet Grooming Kit", price: 32.50, category: "Grooming", image: "https://images.unsplash.com/photo-1757553532952-401e0b0e9386?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2clMjBncm9vbWluZyUyMHBldCUyMHNlcnZpY2V8ZW58MXx8fHwxNzc2MzM0Njc0fDA&ixlib=rb-4.1.0&q=80&w=1080" },
  { id: "p4", name: "Cozy Dog Bed", price: 59.99, category: "Furniture", image: "https://images.unsplash.com/photo-1653356162039-1236e4656c16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBhZG9wdGlvbiUyMHNoZWx0ZXJ8ZW58MXx8fHwxNzc2MzM1MDAxfDA&ixlib=rb-4.1.0&q=80&w=1080" }];


  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast.success("Added to cart! 🛒");
  };

  const updateQuantity = (productId, delta) => {
    setCart((prev) =>
    prev.
    map((item) =>
    item.product.id === productId ? { ...item, quantity: item.quantity + delta } : item
    ).
    filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    toast.success("Removed from cart");
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (/*#__PURE__*/
    _jsxs("div", { className: "min-h-screen bg-gradient-to-br from-background to-muted/30", children: [/*#__PURE__*/
      _jsx(Navbar, {}), /*#__PURE__*/

      _jsxs("div", { className: "container mx-auto px-4 py-12", children: [/*#__PURE__*/
        _jsxs("div", { className: "flex items-center justify-between mb-8", children: [/*#__PURE__*/
          _jsxs("div", { children: [/*#__PURE__*/
            _jsx("h1", { className: "text-4xl font-bold mb-2", children: "Marketplace" }), /*#__PURE__*/
            _jsx("p", { className: "text-muted-foreground text-lg", children: "Adopt a friend or shop for essentials" })] }
          ), /*#__PURE__*/


          _jsxs(Sheet, { children: [/*#__PURE__*/
            _jsx(SheetTrigger, { asChild: true, children: /*#__PURE__*/
              _jsxs(Button, { className: "rounded-full bg-gradient-to-r from-primary to-accent relative", children: [/*#__PURE__*/
                _jsx(ShoppingCart, { className: "w-5 h-5 mr-2" }), "Cart",

                cartItemCount > 0 && /*#__PURE__*/
                _jsx(Badge, { className: "absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 py-0.5", children:
                  cartItemCount }
                )] }

              ) }
            ), /*#__PURE__*/
            _jsxs(SheetContent, { className: "w-full sm:max-w-md", children: [/*#__PURE__*/
              _jsxs(SheetHeader, { children: [/*#__PURE__*/
                _jsx(SheetTitle, { children: "Shopping Cart" }), /*#__PURE__*/
                _jsxs(SheetDescription, { children: [
                  cartItemCount, " ", cartItemCount === 1 ? "item" : "items"] }
                )] }
              ), /*#__PURE__*/
              _jsx("div", { className: "mt-8 space-y-4", children:
                cart.length === 0 ? /*#__PURE__*/
                _jsxs("div", { className: "text-center py-12", children: [/*#__PURE__*/
                  _jsx(ShoppingCart, { className: "w-12 h-12 text-muted-foreground mx-auto mb-3" }), /*#__PURE__*/
                  _jsx("p", { className: "text-muted-foreground", children: "Your cart is empty" })] }
                ) : /*#__PURE__*/

                _jsxs(_Fragment, { children: [/*#__PURE__*/
                  _jsx("div", { className: "space-y-3 max-h-96 overflow-y-auto", children:
                    cart.map((item) => /*#__PURE__*/
                    _jsxs("div", { className: "flex items-center gap-3 p-3 bg-muted rounded-2xl", children: [/*#__PURE__*/
                      _jsx(ImageWithFallback, {
                        src: item.product.image,
                        alt: item.product.name,
                        className: "w-16 h-16 object-cover rounded-xl" }
                      ), /*#__PURE__*/
                      _jsxs("div", { className: "flex-1", children: [/*#__PURE__*/
                        _jsx("h4", { className: "font-bold text-sm", children: item.product.name }), /*#__PURE__*/
                        _jsxs("p", { className: "text-sm text-muted-foreground", children: ["$", item.product.price] }), /*#__PURE__*/
                        _jsxs("div", { className: "flex items-center gap-2 mt-2", children: [/*#__PURE__*/
                          _jsx(Button, {
                            size: "sm",
                            variant: "outline",
                            className: "h-6 w-6 p-0 rounded-lg",
                            onClick: () => updateQuantity(item.product.id, -1), children: /*#__PURE__*/

                            _jsx(Minus, { className: "w-3 h-3" }) }
                          ), /*#__PURE__*/
                          _jsx("span", { className: "text-sm font-medium", children: item.quantity }), /*#__PURE__*/
                          _jsx(Button, {
                            size: "sm",
                            variant: "outline",
                            className: "h-6 w-6 p-0 rounded-lg",
                            onClick: () => updateQuantity(item.product.id, 1), children: /*#__PURE__*/

                            _jsx(Plus, { className: "w-3 h-3" }) }
                          )] }
                        )] }
                      ), /*#__PURE__*/
                      _jsx(Button, {
                        size: "sm",
                        variant: "ghost",
                        className: "h-8 w-8 p-0 rounded-lg",
                        onClick: () => removeFromCart(item.product.id), children: /*#__PURE__*/

                        _jsx(X, { className: "w-4 h-4" }) }
                      )] }, item.product.id
                    )
                    ) }
                  ), /*#__PURE__*/
                  _jsxs("div", { className: "border-t pt-4", children: [/*#__PURE__*/
                    _jsxs("div", { className: "flex items-center justify-between mb-4", children: [/*#__PURE__*/
                      _jsx("span", { className: "font-bold text-lg", children: "Total" }), /*#__PURE__*/
                      _jsxs("span", { className: "font-bold text-2xl text-primary", children: ["$", cartTotal.toFixed(2)] })] }
                    ), /*#__PURE__*/
                    _jsx(Button, { className: "w-full rounded-full bg-gradient-to-r from-primary to-accent", size: "lg", children: "Checkout" }

                    )] }
                  )] }
                ) }

              )] }
            )] }
          )] }
        ), /*#__PURE__*/

        _jsxs(Tabs, { defaultValue: "adopt", className: "w-full", children: [/*#__PURE__*/
          _jsxs(TabsList, { className: "grid w-full max-w-md mx-auto grid-cols-2 mb-8 rounded-2xl p-1 bg-muted h-12", children: [/*#__PURE__*/
            _jsxs(TabsTrigger, { value: "adopt", className: "rounded-xl data-[state=active]:bg-white", children: [/*#__PURE__*/
              _jsx(Heart, { className: "w-4 h-4 mr-2" }), "Adopt Dogs"] }

            ), /*#__PURE__*/
            _jsxs(TabsTrigger, { value: "shop", className: "rounded-xl data-[state=active]:bg-white", children: [/*#__PURE__*/
              _jsx(ShoppingCart, { className: "w-4 h-4 mr-2" }), "Pet Essentials"] }

            )] }
          ), /*#__PURE__*/

          _jsx(TabsContent, { value: "adopt", children: /*#__PURE__*/
            _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6", children:
              dogs.map((dog, index) => /*#__PURE__*/
              _jsx(motion.div, {

                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.4, delay: index * 0.1 }, children: /*#__PURE__*/

                _jsxs(Card, { className: "rounded-3xl border-2 overflow-hidden hover:shadow-2xl transition-all hover:scale-105 cursor-pointer", children: [/*#__PURE__*/
                  _jsxs("div", { className: "relative h-48", children: [/*#__PURE__*/
                    _jsx(ImageWithFallback, {
                      src: dog.image,
                      alt: dog.name,
                      className: "w-full h-full object-cover" }
                    ), /*#__PURE__*/
                    _jsxs(Badge, { className: "absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full", children: [/*#__PURE__*/
                      _jsx(Heart, { className: "w-3 h-3 mr-1 text-red-500" }), "Available"] }

                    )] }
                  ), /*#__PURE__*/
                  _jsxs(CardContent, { className: "p-4", children: [/*#__PURE__*/
                    _jsx("h3", { className: "font-bold text-xl mb-1", children: dog.name }), /*#__PURE__*/
                    _jsxs("p", { className: "text-sm text-muted-foreground mb-3", children: [dog.breed, " \u2022 ", dog.age] }), /*#__PURE__*/
                    _jsx("p", { className: "text-xs text-muted-foreground mb-3", children: dog.location }), /*#__PURE__*/
                    _jsxs(Button, { className: "w-full rounded-full bg-gradient-to-r from-primary to-accent", children: [/*#__PURE__*/
                      _jsx(Heart, { className: "w-4 h-4 mr-2" }), "Adopt Now"] }

                    )] }
                  )] }
                ) }, dog.id
              )
              ) }
            ) }
          ), /*#__PURE__*/

          _jsx(TabsContent, { value: "shop", children: /*#__PURE__*/
            _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6", children:
              products.map((product, index) => /*#__PURE__*/
              _jsx(motion.div, {

                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.4, delay: index * 0.1 }, children: /*#__PURE__*/

                _jsxs(Card, { className: "rounded-3xl border-2 overflow-hidden hover:shadow-2xl transition-all hover:scale-105", children: [/*#__PURE__*/
                  _jsxs("div", { className: "relative h-48", children: [/*#__PURE__*/
                    _jsx(ImageWithFallback, {
                      src: product.image,
                      alt: product.name,
                      className: "w-full h-full object-cover" }
                    ), /*#__PURE__*/
                    _jsx(Badge, { className: "absolute top-3 right-3 bg-primary text-white rounded-full", children:
                      product.category }
                    )] }
                  ), /*#__PURE__*/
                  _jsxs(CardContent, { className: "p-4", children: [/*#__PURE__*/
                    _jsx("h3", { className: "font-bold mb-1", children: product.name }), /*#__PURE__*/
                    _jsxs("p", { className: "text-2xl font-bold text-primary mb-3", children: ["$", product.price] }), /*#__PURE__*/
                    _jsxs(Button, {
                      onClick: () => addToCart(product),
                      className: "w-full rounded-full bg-gradient-to-r from-primary to-accent", children: [/*#__PURE__*/

                      _jsx(ShoppingCart, { className: "w-4 h-4 mr-2" }), "Add to Cart"] }

                    )] }
                  )] }
                ) }, product.id
              )
              ) }
            ) }
          )] }
        )] }
      )] }
    ));

}