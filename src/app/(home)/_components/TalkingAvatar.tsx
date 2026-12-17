"use client";

import Image from "next/image";
import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";

const lines = [
  "Hi! Poke me.",
  "Hey, that tickles!",
  "Careful, I just fixed my hair.",
  "You again?",
  "Okay, now you're just having fun.",
  "I'm a drawing. I have all day.",
  "Out of lines. From the top!",
];

export default function TalkingAvatar() {
  const [index, setIndex] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex w-full items-center gap-5 lg:w-60 lg:flex-col-reverse">
        <motion.button
          type="button"
          aria-label="Poke the avatar"
          onClick={() => setIndex((value) => (value + 1) % lines.length)}
          whileTap={{ scale: 0.92, rotate: -5 }}
          transition={{ type: "spring", stiffness: 500, damping: 12 }}
          className="comic comic-lift relative h-33 w-33 shrink-0 cursor-pointer select-none overflow-hidden rounded-full bg-white lg:h-52 lg:w-52"
        >
          <Image
            src="https://portfolio-img.yizhe.dev/avatar.png"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 208px, 132px"
            className="object-cover"
          />
        </motion.button>

        <div aria-live="polite" className="min-w-0 lg:flex lg:h-18 lg:items-end">
          {/* key 讓每句都重新掛載，彈出動畫才會重播 */}
          <p
            key={index}
            className="comic relative rounded-card bg-white px-4 py-2.5 font-comic text-[15px] leading-snug font-bold text-balance text-ink motion-safe:animate-in motion-safe:zoom-in-90 motion-safe:duration-200 lg:text-center"
          >
            {lines[index]}
            <span
              aria-hidden="true"
              className="absolute top-1/2 -left-2 h-3.5 w-3.5 -translate-y-1/2 rotate-45 border-b-2 border-l-2 border-ink bg-white lg:top-auto lg:-bottom-2 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-0 lg:-rotate-45"
            />
          </p>
        </div>
      </div>
    </MotionConfig>
  );
}
