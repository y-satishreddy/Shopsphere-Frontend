import Logo from "../assets/logo.png";

import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";

const Footer = () => {
  const shopLinks = [
    "All Products",
    "Electronics",
    "Fashion",
    "Home & Living",
    "Beauty",
    "New Arrivals",
  ];

  const supportLinks = [
    "My Account",
    "My Orders",
    "Track Order",
    "Wishlist",
    "FAQs",
    "Returns & Refunds",
  ];

  const socials = [
    { icon: FaFacebookF, label: "Facebook" },
    { icon: FaInstagram, label: "Instagram" },
    { icon: FaXTwitter, label: "X" },
    { icon: FaYoutube, label: "YouTube" },
  ];

  const contactDetails = [
    {
      icon: Mail,
      value: "support@shopsphere.com",
      href: "mailto:support@shopsphere.com",
    },
    {
      icon: Phone,
      value: "+1 (800) 123-4567",
      href: "tel:+18001234567",
    },
    {
      icon: MapPin,
      value: "Your business location",
      href: "#",
    },
  ];

  const renderLinks = (links) =>
    links.map((link) => (
      <li key={link}>
        <a
          href="#"
          className="group flex w-fit items-center gap-1.5 text-sm text-body transition-all duration-300 hover:translate-x-1 hover:text-primary"
        >
          {link}
          <ArrowUpRight
            size={13}
            className="opacity-0 transition-all duration-300 group-hover:opacity-100"
          />
        </a>
      </li>
    ));

  return (
    <footer className="relative overflow-hidden border-t border-blue-100 bg-primary-light">
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-200/40 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-24 h-64 w-64 rounded-full bg-white/70 blur-3xl" />

      {/* Main Footer */}
      <div className="relative mx-auto max-w-6xl px-4 py-9 sm:px-6 lg:py-11">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            <a href="/" className="inline-flex items-center">
              <img
                src={Logo}
                alt="ShopSphere"
                className="h-16 w-auto object-contain"
              />
            </a>

            <p className="mt-3 max-w-sm text-sm leading-6 text-body">
              Your everyday shopping destination. Discover products you love,
              explore exciting deals, and enjoy a seamless shopping experience.
            </p>

            {/* Social Media */}
            <div className="mt-4 flex items-center gap-2.5">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-white text-body shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white hover:shadow-md hover:shadow-primary/20"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-sm font-bold text-heading">Explore</h3>

            <ul className="space-y-2.5">{renderLinks(shopLinks)}</ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-bold text-heading">
              Customer Support
            </h3>

            <ul className="space-y-2.5">{renderLinks(supportLinks)}</ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-sm font-bold text-heading">
              Get in Touch
            </h3>

            <p className="mb-4 text-sm leading-6 text-body">
              Have a question? We'd love to hear from you.
            </p>

            <div className="space-y-3.5">
              {contactDetails.map(({ icon: Icon, value, href }) => (
                <a
                  key={value}
                  href={href}
                  className="group flex w-fit items-center gap-3 text-sm text-body transition-colors duration-300 hover:text-primary"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-primary shadow-sm transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <Icon size={15} />
                  </span>

                  <span className="break-all">{value}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="relative border-t border-blue-100 ">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-4 sm:flex-row sm:px-6">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} ShopSphere. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-muted">
            <a href="#" className="transition-colors hover:text-primary">
              Privacy Policy
            </a>

            <a href="#" className="transition-colors hover:text-primary">
              Terms & Conditions
            </a>

            <a href="#" className="transition-colors hover:text-primary">
              Help Center
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
