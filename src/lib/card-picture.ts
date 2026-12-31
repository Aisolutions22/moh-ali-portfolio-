/**
 * A project picture in a card. Every one has a smaller copy beside it, `<name>-800.webp`, so a card never
 * downloads more pixels than it shows. width: of the full picture.
 */
export const cardPicture = (src: string, width: number) => ({
  src,
  srcSet: `${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} ${width}w`,
  sizes: "(min-width: 1024px) 370px, (min-width: 640px) 50vw, 90vw",
});

/** The poster of his talk at n8n Cairo Meetup #2, for the pages that show it half a page wide. */
export const MEETUP_PICTURE = {
  src: "/images/talks/mohamed-ali-n8n-cairo-meetup-2-1200.webp",
  srcSet:
    "/images/talks/mohamed-ali-n8n-cairo-meetup-2-720.webp 720w, /images/talks/mohamed-ali-n8n-cairo-meetup-2-1200.webp 1200w",
  sizes: "(min-width: 768px) 560px, calc(100vw - 48px)",
  width: 1200,
  height: 675,
};
