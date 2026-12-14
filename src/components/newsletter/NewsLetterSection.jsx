import { Mail, Send } from "lucide-react";
import newsletterImage from "../../assets/home/newsletter.png";

const NewsletterSection = () => {
  return (
    <section className="w-full px-4 pb-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-sky-50 via-blue-100 to-indigo-100 px-5 py-3 sm:px-8 md:flex-row md:items-center md:justify-between md:gap-8 md:px-9">
        {/* Left Content */}
        <div className="flex w-full items-center gap-4 sm:gap-5 md:flex-1">
          {/* Newsletter Illustration */}
          <div className="flex h-24 w-24 shrink-0 items-center justify-center sm:h-28 sm:w-28 lg:h-32 lg:w-32">
            <img
              src={newsletterImage}
              alt="Newsletter envelope illustration"
              className="h-full w-full object-contain drop-shadow-md transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Heading and Description */}
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold leading-tight tracking-tight text-heading sm:text-xl lg:text-2xl">
              Subscribe to Our Newsletter
            </h2>

            <p className="mt-2 max-w-md text-xs leading-relaxed text-body sm:text-sm">
              Get the latest updates, exclusive deals and special offers
              straight to your inbox.
            </p>
          </div>
        </div>

        {/* Subscription Form */}
        <form className="flex w-full flex-col gap-2 rounded-2xl bg-white/70 p-2 shadow-sm ring-1 ring-white/80 sm:flex-row sm:items-center sm:rounded-full sm:p-1.5 md:w-[43%] md:max-w-md md:shrink-0">
          {/* Email Input */}
          <div className="flex h-11 flex-1 items-center gap-3 rounded-full px-3 sm:min-w-0 sm:px-4">
            <Mail size={18} strokeWidth={1.7} className="shrink-0 text-muted" />

            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              required
              className="w-full min-w-0 bg-transparent text-sm text-heading outline-none placeholder:text-muted"
            />
          </div>

          {/* Subscribe Button */}
          <button
            type="submit"
            className="flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-primary px-6 text-sm font-bold text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-primary-dark hover:to-blue-700 hover:shadow-lg active:translate-y-0"
          >
            Subscribe
            <Send size={15} strokeWidth={1.8} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSection;
