const BenefitItem = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex h-full flex-col items-center gap-2 text-center sm:flex-row sm:items-center sm:gap-3 sm:text-left">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
        <Icon size={24} strokeWidth={1.5} />
      </div>

      <div>
        <h3 className="text-sm font-semibold text-heading sm:text-base">
          {title}
        </h3>

        <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
          {description}
        </p>
      </div>
    </div>
  );
};

export default BenefitItem;
