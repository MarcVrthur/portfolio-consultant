interface StatCardProps {
  value: string;
  label: string;
}

export default function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="border-t-2 border-brand-800 bg-white p-6 md:p-8 rounded-sm border border-gray-200 border-t-brand-800">
      <p className="text-3xl md:text-4xl font-heading font-bold text-black mb-2">
        {value}
      </p>
      <p className="text-gray-500 text-sm md:text-base">{label}</p>
    </div>
  );
}
