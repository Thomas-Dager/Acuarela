import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description: string;
  badge?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  badge,
  actions,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 pb-6 mb-6 border-b border-[#E5E5E5] sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="space-y-1.5">
        {badge ? (
          <span className="inline-flex items-center rounded-full border border-[#E5E5E5] bg-[#F7F7F7] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[#525252]">
            {badge}
          </span>
        ) : null}
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#171717]">
          {title}
        </h1>
        <p className="text-sm text-[#525252] max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
      {actions ? <div className="flex flex-wrap gap-2 shrink-0">{actions}</div> : null}
    </div>
  );
}
