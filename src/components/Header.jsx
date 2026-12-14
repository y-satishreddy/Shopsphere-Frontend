import Logo from "../assets/logo.png";
import {
  Search,
  UserRound,
  ShoppingCart,
  Heart,
  Menu,
  ChevronDown,
  Package,
  Settings,
  LogOut,
  Truck,
  CircleHelp,
} from "lucide-react";

const Header = () => {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Deals", href: "/deals" },
    { name: "New Arrivals", href: "/new-arrivals" },
    { name: "Bestsellers", href: "/bestsellers" },
  ];

  return (
    <header className="w-full bg-white">
      {/* Main Header */}
      <div className="w-full shadow-[0_4px_15px_rgba(15,23,42,0.06)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:gap-5 sm:px-6">
          {/* Logo */}
          <a href="/" className="shrink-0">
            <img
              src={Logo}
              alt="ShopSphere"
              className="h-12 w-auto object-contain sm:h-14"
            />
          </a>

          {/* Desktop Search */}
          <div className="hidden min-w-0 max-w-[520px] flex-1 items-center md:flex">
            <div className="flex w-full items-center rounded-full border border-slate-200 bg-slate-50 p-1 transition-all duration-300 hover:border-slate-300 focus-within:border-blue-500 focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(37,99,235,0.08)]">
              <Search size={19} className="ml-3 shrink-0 text-slate-400" />

              <input
                type="text"
                placeholder="Search for products, brands and more..."
                className="w-full min-w-0 bg-transparent px-3 py-2.5 text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />

              <button className="flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700">
                <Search size={16} />
                Search
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Account Dropdown */}
            <div className="group relative hidden sm:block">
              <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600">
                <UserRound size={18} />
                <span className="hidden lg:block">Account</span>
                <ChevronDown size={14} />
              </button>

              <div className="invisible absolute right-0 top-full z-50 mt-2 w-52 translate-y-2 rounded-xl border border-slate-100 bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {[
                  { name: "My Profile", icon: UserRound },
                  { name: "My Orders", icon: Package },
                  { name: "Wishlist", icon: Heart },
                  { name: "Settings", icon: Settings },
                  { name: "Logout", icon: LogOut },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.name}
                      href="#"
                      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Icon size={17} />
                      {item.name}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Wishlist */}
            <a
              href="/wishlist"
              aria-label="Wishlist"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
            >
              <Heart size={19} />
            </a>

            {/* Cart */}
            <a
              href="/cart"
              aria-label="Shopping Cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white transition hover:bg-blue-700"
            >
              <ShoppingCart size={19} />

              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold">
                2
              </span>
            </a>

            {/* Mobile Menu */}
            <button
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>

          {/* Mobile Search */}
          <div className="w-full md:hidden">
            <div className="flex w-full items-center rounded-full border border-slate-200 bg-slate-50 p-1 transition-all duration-300 hover:border-slate-300 focus-within:border-blue-500 focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(37,99,235,0.08)]">
              <Search size={18} className="ml-3 shrink-0 text-slate-400" />

              <input
                type="text"
                placeholder="Search products, brands..."
                className="w-full min-w-0 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-slate-400"
              />

              <button
                aria-label="Search"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
              >
                <Search size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Navigation - Large Screens Only */}
      <nav className="hidden w-full border-b border-slate-200 lg:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          {/* Categories */}
          <a
            href="/categories"
            className="flex shrink-0 items-center gap-2 rounded-xl  px-4 py-2 text-sm font-semibold transition border-blue-600 bg-blue-600 text-white"
          >
            <Menu size={17} />
            All Categories
            <ChevronDown size={14} />
          </a>

          {/* Navigation Links */}
          <div className="flex items-center gap-5 lg:gap-7">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-2 text-sm font-medium transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-blue-600 after:transition-transform after:duration-300 hover:text-blue-600 hover:after:scale-x-100 ${
                  index === 0
                    ? "text-blue-600 after:scale-x-100"
                    : "text-slate-600"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Track Order & Help */}
          <div className="flex items-center gap-2">
            <a
              href="/track-order"
              className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <Truck size={16} />
              <span>Track Order</span>
            </a>

            <a
              href="/help"
              className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
            >
              <CircleHelp size={16} />
              <span>Help</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Tablet Navigation - Medium Screens Only */}
      <nav className="hidden border-b border-slate-200 py-2 md:block lg:hidden">
        <div className="mx-auto flex max-w-6xl items-center gap-5 overflow-x-auto px-4 sm:px-6">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative shrink-0 py-1.5 text-sm font-medium transition after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-blue-600 after:transition-transform hover:text-blue-600 hover:after:scale-x-100 ${
                index === 0
                  ? "text-blue-600 after:scale-x-100"
                  : "text-slate-600"
              }`}
            >
              {link.name}
            </a>
          ))}

          <a
            href="/track-order"
            className="flex shrink-0 items-center gap-2 py-1.5 text-sm font-medium text-slate-600 transition hover:text-blue-600"
          >
            <Truck size={16} />
            Track Order
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
