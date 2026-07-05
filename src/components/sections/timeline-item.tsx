interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  isLast?: boolean;
}

export default function TimelineItem({
  year,
  title,
  description,
  isLast = false,
}: TimelineItemProps) {
  return (
    <div className="flex gap-6 md:gap-8">
      {/* Left column: year + line */}
      <div className="flex flex-col items-center w-20 md:w-24 shrink-0">
        <span className="text-sm font-semibold text-gray-600 bg-brand-50 px-2 py-0.5 rounded-sm">
          {year}
        </span>
        {!isLast && (
          <div className="w-px flex-1 bg-gray-200 mt-2 min-h-[40px]" />
        )}
      </div>

      {/* Right column: content */}
      <div className={`pb-10 ${isLast ? "" : ""}`}>
        <h4 className="text-lg font-heading font-semibold text-black mb-1">
          {title}
        </h4>
        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
