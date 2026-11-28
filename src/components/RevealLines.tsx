import React from "react";

interface RevealLinesProps {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3";
  hero?: boolean;
}

export default function RevealLines({
  lines,
  className = "",
  as: Tag = "h2",
  hero = false,
}: RevealLinesProps) {
  return (
    <Tag className={`${hero ? "" : "reveal-lines"} ${className}`.trim()}>
      {lines.map((line, i) => (
        <span className="line" key={i}>
          <span className="line-in chrome">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
