import React from "react";

interface ScrubWordsProps {
  text: string;
  highlight?: string;
  className?: string;
  as?: "h2" | "p";
}

export default function ScrubWords({
  text,
  highlight,
  className = "",
  as: Tag = "h2",
}: ScrubWordsProps) {
  const words = text.split(" ");

  return (
    <Tag className={className} data-scrub-words="">
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,!?]/g, "");
        const isHighlighted = highlight && cleanWord.toLowerCase() === highlight.toLowerCase();
        return (
          <React.Fragment key={idx}>
            {isHighlighted ? (
              <span className="w g-underline">{word}</span>
            ) : (
              <span className="w">{word}</span>
            )}
            {idx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </Tag>
  );
}
