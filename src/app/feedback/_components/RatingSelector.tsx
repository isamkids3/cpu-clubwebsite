const RATINGS = [
  { value: 1, label: "Poor" },
  { value: 2, label: "Fair" },
  { value: 3, label: "Good" },
  { value: 4, label: "Great" },
  { value: 5, label: "Excellent" },
];

// Five radio buttons styled as tiles, so keyboard and screen readers work.
export default function RatingSelector() {
  return (
    <fieldset>
      <legend className="mb-2">Rating</legend>
      <div className="grid grid-cols-5 gap-2">
        {RATINGS.map((rating) => (
          <label key={rating.value} className="cursor-pointer">
            <input
              type="radio"
              name="rating"
              value={rating.value}
              required
              className="peer sr-only"
            />
            <span className="flex flex-col items-center rounded-lg border border-neutral-300 py-2 transition-colors hover:border-[#00a843] peer-checked:border-[#00a843] peer-checked:bg-[#00ff66] peer-checked:text-black peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#00a843]">
              <span className="text-lg font-bold">{rating.value}</span>
              <span className="text-[11px]">{rating.label}</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
