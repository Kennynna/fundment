"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";

const foundations = [
  {
    name: "Плитный фундамент",
    description: "Монолитная плита под всей площадью здания.",
    image: "/images/foundation-slab.webp",
    alt: "Монолитная бетонная плита в деревянной опалубке",
  },
  {
    name: "Свайный фундамент",
    description: "Опоры, передающие нагрузку на нижние слои грунта.",
    image: "/images/foundation-piles.webp",
    alt: "Бетонные сваи с ростверком и буровая установка",
  },
  {
    name: "Ленточный фундамент",
    description: "Непрерывная опора под несущими стенами.",
    image: "/images/foundation-strip.webp",
    alt: "Бетонные ленты по периметру и под внутренними стенами",
  },
  {
    name: "Столбчатый фундамент",
    description: "Отдельные опоры в расчётных точках здания.",
    image: "/images/foundation-columns.webp",
    alt: "Отдельные бетонные опоры на участке",
  },
];

function FoundationCard({
  item,
  index,
}: {
  item: (typeof foundations)[number];
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.12 });
  const reduced = useReducedMotion();
  const { name, description, image, alt } = item;
  return (
    <motion.article
      ref={ref}
      className="foundation-card foundation-reveal"
      initial={false}
      animate={
        seen && !reduced
          ? { opacity: [0.18, 1], y: [32, 0] }
          : { opacity: 1, y: 0 }
      }
      transition={{
        duration: reduced ? 0 : 0.65,
        delay: reduced ? 0 : index * 0.13,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <h3>{name}</h3>
      <figure className="foundation-card-photo" tabIndex={0}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 370px) calc(100vw - 72px), (max-width: 760px) calc(50vw - 42px), (max-width: 1440px) calc(25vw - 42px), 280px"
        />
        <figcaption>{description}</figcaption>
      </figure>
    </motion.article>
  );
}

export function FoundationCards() {
  return (
    <div id="foundation-examples-title" className="foundation-grid">
      {foundations.map((item, index) => (
        <FoundationCard key={item.name} item={item} index={index} />
      ))}
    </div>
  );
}
