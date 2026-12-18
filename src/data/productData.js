import smartwatch from "../assets/products/watch.png";
import earbuds from "../assets/products/pods.png";
import hoodie from "../assets/products/hoodies.png";
import sneakers from "../assets/products/sneakers.png";

const productTemplates = [
  {
    name: "Smart Watch Series 8",
    image: smartwatch,
    badge: "BESTSELLER",
    rating: 4.5,
    reviews: 128,
    price: 199,
    originalPrice: 249,
  },
  {
    name: "Wireless Earbuds Pro",
    image: earbuds,
    badge: "NEW",
    rating: 4.6,
    reviews: 210,
    price: 89,
    originalPrice: 119,
  },
  {
    name: "Men's Hoodie",
    image: hoodie,
    badge: "SALE",
    rating: 4.4,
    reviews: 95,
    price: 49,
    originalPrice: 61,
  },
  {
    name: "Casual Sneakers",
    image: sneakers,
    badge: "NEW",
    rating: 4.5,
    reviews: 164,
    price: 69,
    originalPrice: 89,
  },
];

export const products = Array.from({ length: 120 }, (_, index) => {
  const template = productTemplates[index % productTemplates.length];

  return {
    ...template,
    id: index + 1,
    price: template.price + (index % 5) * 2,
    reviews: template.reviews + index,
  };
});
