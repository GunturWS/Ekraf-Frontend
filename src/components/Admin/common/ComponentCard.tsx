import React from "react";

interface ComponentCardProps {
  title: string;
  children: React.ReactNode;
  className?: string; // Custom styling
  desc?: string; // Description text
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = "",
  desc = "",
}) => {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm ${className}`}
    >
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 bg-gray-50">
        <h3 className="text-base font-semibold text-gray-800">{title}</h3>
        {desc && <p className="mt-1 text-sm text-gray-500">{desc}</p>}
      </div>

      {/* Body */}
      <div className="p-6">{children}</div>
    </div>
  );
};

export default ComponentCard;
