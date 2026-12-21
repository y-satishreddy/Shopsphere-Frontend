import smartwatch from "../assets/products/watch.png";
import earbuds from "../assets/products/pods.png";
import hoodie from "../assets/products/hoodies.png";
import sneakers from "../assets/products/sneakers.png";

const productTemplates = [
  {
    name: "Smart Watch Series 8",
    image: smartwatch,
    badge: "BESTSELLER",
  },
  {
    name: "Wireless Earbuds Pro",
    image: earbuds,
    badge: "NEW",
  },
  {
    name: "Men's Hoodie",
    image: hoodie,
    badge: "SALE",
  },
  {
    name: "Casual Sneakers",
    image: sneakers,
    badge: "NEW",
  },
];

const ratings = [3.8, 4.0, 4.2, 4.3, 4.5, 4.6, 4.8, 4.9];

export const products = Array.from({ length: 120 }, (_, index) => {
  const templateIndex =
    (index * 3 + Math.floor(index / 4)) % productTemplates.length;

  const template = productTemplates[templateIndex];

  const price = 35 + ((index * 37 + 11) % 190);

  return {
    ...template,
    id: index + 1,
    price,
    originalPrice: price + 15 + ((index * 13) % 60),
    rating: ratings[(index * 5 + 2) % ratings.length],
    reviews: 25 + ((index * 47 + 31) % 450),
  };
});
