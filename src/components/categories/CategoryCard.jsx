const CategoryCard = ({ category }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl p-3 ${category.bgColor}`}
    >
      <img
        src={category.image}
        alt={category.name}
        className="h-20 w-full object-contain"
      />

      <h3 className="mt-2 text-center text-sm font-semibold text-heading">
        {category.name}
      </h3>
    </div>
  );
};

export default CategoryCard;
