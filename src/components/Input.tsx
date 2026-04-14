type Input = {
  placeholder: string;
  value: string;
  onChange: (s: string) => void;
};
export function Input({ placeholder, value, onChange }: Input) {
  return (
    <input
      type="text"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
    />
  );
}
