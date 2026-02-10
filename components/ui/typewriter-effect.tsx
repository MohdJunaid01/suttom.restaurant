"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface Word {
  text: string;
  className?: string;
}

export const TypewriterEffectSmooth = ({
  words,
  className,
  cursorClassName,
}: {
  words: Word[];
  className?: string;
  cursorClassName?: string;
}) => {
  const wordsArray = words.map((word) => ({
    ...word,
    text: word.text.split(""),
  }));

  const renderWords = () => {
    return (
      <div>
        {wordsArray.map((word, idx) => (
          <div key={`word-${idx}`} className="inline">
            {word.text.map((char, index) => (
              <motion.span
                key={`char-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{
                  duration: 0.05,
                  delay: index * 0.03,
                }}
                className={cn(word.className, "inline-block")}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
            {idx < wordsArray.length - 1 && <span className="inline">&nbsp;</span>}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className={cn("text-base sm:text-xl md:text-3xl lg:text-4xl font-bold text-center", className)}>
      <div className="my-6">
        <div className="font-bold">{renderWords()}</div>
      </div>
    </div>
  );
};
