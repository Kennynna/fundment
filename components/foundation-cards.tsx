"use client";

import { useId, useRef, useState, type ComponentPropsWithoutRef } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";

type Foundation = {
  name: string;
  description: string;
  use: string;
  photos: { src: string; alt: string }[];
};

const foundations: Foundation[] = [
  {
    name: "Плитный фундамент",
    description: "Монолитная плита под всей площадью здания.",
    use: "Для слабых и пучинистых грунтов, домов из газобетона, кирпича и монолита. Плита сразу служит основанием пола первого этажа.",
    photos: [
      { src: "/images/foundation-slab.webp", alt: "Монолитная бетонная плита в деревянной опалубке" },
      { src: "/images/foundation-slab-1.webp", alt: "Залитая плита с выпусками арматуры рядом с деревянным каркасом дома" },
      { src: "/images/foundation-slab-2.webp", alt: "Поверхность бетонной плиты в опалубке, справа мини-экскаватор" },
      { src: "/images/foundation-slab-3.webp", alt: "Арматурная сетка и забетонированная часть плиты" },
    ],
  },
  {
    name: "Свайный фундамент",
    description: "Опоры, передающие нагрузку на нижние слои грунта.",
    use: "Для участков с перепадом рельефа, слабыми грунтами и высоким уровнем грунтовых вод. Сваи объединяются монолитным ростверком.",
    photos: [
      { src: "/images/foundation-piles.webp", alt: "Бетонные сваи с ростверком и буровая установка" },
      { src: "/images/foundation-piles-1.webp", alt: "Ряды бетонных свай с выпусками арматуры у строящегося дома" },
      { src: "/images/foundation-piles-2.webp", alt: "Свайное поле и деревянная опалубка ростверка" },
    ],
  },
  {
    name: "Ленточный фундамент",
    description: "Непрерывная опора под несущими стенами.",
    use: "Для домов с тяжёлыми стенами из кирпича, блоков и монолита, в том числе с цокольным этажом или подвалом.",
    photos: [
      { src: "/images/foundation-strip.webp", alt: "Бетонные ленты по периметру и под внутренними стенами" },
      { src: "/images/foundation-strip-1.webp", alt: "Бетонная лента в опалубке с выпусками арматуры" },
      { src: "/images/foundation-strip-2.webp", alt: "Угол ленточного фундамента и внутренние ленты после снятия опалубки" },
      { src: "/images/foundation-strip-3.webp", alt: "Свежезалитые ленты фундамента в деревянной опалубке" },
    ],
  },
  {
    name: "Столбчатый фундамент",
    description: "Отдельные опоры в расчётных точках здания.",
    use: "Экономичное решение для каркасных и деревянных домов, бань, веранд и хозяйственных построек.",
    photos: [
      { src: "/images/foundation-columns.webp", alt: "Отдельные бетонные опоры на участке" },
      { src: "/images/foundation-columns-1.webp", alt: "Бетонные столбы под деревянными балками" },
      { src: "/images/foundation-columns-2.webp", alt: "Ряды бетонных столбов на отдельных подошвах" },
    ],
  },
];

function FoundationCard({
  item,
  index,
  onOpen,
}: {
  item: Foundation;
  index: number;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.12 });
  const reduced = useReducedMotion();
  const { name, description, use, photos: [cover] } = item;
  return (
    <m.article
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
      <p className="foundation-card-use">{use}</p>
      <figure className="foundation-card-photo">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(max-width: 370px) calc(100vw - 72px), (max-width: 760px) calc(50vw - 42px), (max-width: 1440px) calc(25vw - 42px), 280px"
        />
        <figcaption>{description}</figcaption>
      </figure>
      <button
        className="foundation-gallery-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-label={`Смотреть фото: ${name}`}
        onClick={onOpen}
      >
        Смотреть фото
      </button>
    </m.article>
  );
}

function GalleryButton({ onPress, ...props }: Omit<ComponentPropsWithoutRef<"button">, "onClick" | "type"> & {
  onPress: () => void;
}) {
  const start = useRef<{ id: number; x: number; y: number } | null>(null);

  return (
    <button
      {...props}
      type="button"
      onTouchStart={(event) => {
        const touch = event.touches[0];
        start.current = event.touches.length === 1
          ? { id: touch.identifier, x: touch.clientX, y: touch.clientY }
          : null;
      }}
      onTouchCancel={() => { start.current = null; }}
      onTouchEnd={(event) => {
        const origin = start.current;
        start.current = null;
        const touch = event.changedTouches[0];
        if (!origin || !touch || touch.identifier !== origin.id || !event.cancelable) return;
        const moved = Math.hypot(touch.clientX - origin.x, touch.clientY - origin.y);
        const target = document.elementFromPoint(touch.clientX, touch.clientY);
        if (moved <= 12 && target && event.currentTarget.contains(target)) {
          // Handle the tap even when the browser omits the click after a swipe.
          event.preventDefault();
          onPress();
        }
      }}
      onClick={onPress}
    />
  );
}

export function FoundationCards() {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const titleId = useId();
  const [foundation, setFoundation] = useState<Foundation | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const count = foundation?.photos.length ?? 0;
  const photo = foundation?.photos[photoIndex];

  function showPhoto(step: number) {
    if (count > 1) {
      setPhotoIndex((current) => (current + step + count) % count);
    }
  }

  return (
    <>
      <div id="foundation-examples-title" className="foundation-grid">
        {foundations.map((item, index) => (
          <FoundationCard
            key={item.name}
            item={item}
            index={index}
            onOpen={() => {
              touchStart.current = null;
              setFoundation(item);
              setPhotoIndex(0);
              dialog.current?.showModal();
            }}
          />
        ))}
      </div>
      <dialog
        ref={dialog}
        className="foundation-gallery"
        aria-labelledby={titleId}
        onClose={(event) => {
          if (event.currentTarget.open) return;
          setFoundation(null);
          touchStart.current = null;
        }}
        onKeyDown={(event) => {
          if (count < 2) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            showPhoto(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="foundation-gallery-header">
          <h2 id={titleId}>{foundation?.name}</h2>
          <GalleryButton aria-label="Закрыть галерею" onPress={() => dialog.current?.close()}>
            ×
          </GalleryButton>
        </div>
        {photo && (
          <div
            className="foundation-gallery-stage"
            onTouchStart={(event) => {
              const touch = event.touches[0];
              touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchCancel={() => { touchStart.current = null; }}
            onTouchEnd={(event) => {
              const start = touchStart.current;
              touchStart.current = null;
              if (!start) return;
              const touch = event.changedTouches[0];
              const dx = touch.clientX - start.x;
              const dy = touch.clientY - start.y;
              if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy)) {
                showPhoto(dx < 0 ? 1 : -1);
              }
            }}
          >
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 760px) 94vw, 880px"
              loading="eager"
              draggable={false}
            />
          </div>
        )}
        {foundation && count > 1 && (
          <>
            <div className="foundation-gallery-controls">
              <GalleryButton aria-label="Предыдущее фото" onPress={() => showPhoto(-1)}><span aria-hidden="true">←</span> Назад</GalleryButton>
              <span className="foundation-gallery-counter" aria-live="polite" aria-atomic="true">{photoIndex + 1} / {count}</span>
              <GalleryButton aria-label="Следующее фото" onPress={() => showPhoto(1)}>Далее <span aria-hidden="true">→</span></GalleryButton>
            </div>
            <div className="foundation-gallery-thumbnails" role="group" aria-label="Фотографии фундамента">
              {foundation.photos.map((item, index) => (
                <GalleryButton
                  key={item.src}
                  aria-label={`Фото ${index + 1}: ${item.alt}`}
                  aria-pressed={index === photoIndex}
                  onPress={() => setPhotoIndex(index)}
                >
                  <Image src={item.src} alt="" fill sizes="(max-width: 760px) 56px, 72px" />
                </GalleryButton>
              ))}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
