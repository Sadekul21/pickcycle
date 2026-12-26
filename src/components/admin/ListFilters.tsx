import FormInput from "@/components/shared/FormInput";
import FormSelect from "@/components/shared/FormSelect";

type Props = {
  placeholder: string;
  search: string;
  onSearch: (search: string) => void;
  status: string;
  onStatus: (status: string) => void;
};

export default function ListFilters({
  placeholder,
  search,
  onSearch,
  status,
  onStatus,
}: Props) {
  return (
    <div className="mb-5 grid gap-3.5 md:grid-cols-[2fr_1fr]">
      <FormInput
        label="Search"
        name="search"
        type="search"
        placeholder={placeholder}
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <FormSelect
        label="Status"
        name="status"
        value={status}
        onChange={(e) => onStatus(e.target.value)}
      >
        <option value="">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </FormSelect>
    </div>
  );
}
