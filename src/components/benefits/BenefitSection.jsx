import BenefitItem from "./BenefitItem";

const BenefitSection = ({ benefits = [] }) => {
  return (
    <section className="w-full py-8">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-5 sm:px-6 lg:grid-cols-4 lg:gap-4">
        {benefits.map((benefit) => (
          <div
            key={benefit.id}
            className="rounded-xl bg-background-light p-3 sm:p-5 lg:bg-transparent"
          >
            <BenefitItem
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default BenefitSection;
