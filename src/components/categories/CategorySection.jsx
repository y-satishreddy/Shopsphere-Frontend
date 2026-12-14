import { useRef, useState } from "react";
import { categories } from "../../data/categoriesData";
import CategoryCard from "./CategoryCard";

const CategorySection = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;

    scrollRef.current.scrollLeft -= e.movementX * 1.2;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleMore = () => {
    scrollRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full pb-8 ">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-heading sm:text-2xl">
            Shop by Category
          </h2>

          <button
            className="cursor-pointer font-semibold text-primary transition hover:text-primary-dark"
            onClick={handleMore}
          >
            More →
          </button>
        </div>

        <div
          ref={scrollRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`overflow-x-auto scrollbar-hide ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          <div className="grid w-max grid-flow-col grid-rows-2 gap-3 md:flex md:w-max md:gap-4">
            {categories.map((category) => (
              <div
                key={category.id}
                className="w-[calc((100vw-60px)/2)] sm:w-36 lg:w-40"
              >
                <CategoryCard category={category} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
