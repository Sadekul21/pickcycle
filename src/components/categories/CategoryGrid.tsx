import CategoryCard from "@/components/shared/CategoryCard";
import MessageBox from "@/components/shared/MessageBox";
import RetryButton from "@/components/shared/RetryButton";
import { getCategories } from "@/lib/categories";

export default async function CategoryGrid() {
  const categories = await getCategories();

  if (!categories) {
    return (
      <MessageBox
        title="The categories didn’t load"
        text="Check your connection and try again."
      >
        <RetryButton />
      </MessageBox>
    );
  }

  if (categories.length === 0) {
    return (
      <MessageBox
        title="No categories open right now"
        text="We’re updating what we collect. Please check again soon."
      />
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 md:gap-x-7 md:gap-y-13">
      {categories.map((category) => (
        <CategoryCard key={category._id} category={category} showExamples />
      ))}
    </div>
  );
}
