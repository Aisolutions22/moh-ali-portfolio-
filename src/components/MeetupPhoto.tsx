// His photo beside the banner of Claude Community Egypt. Always shown whole: the shoes and the word
// "Egypt" on the banner are both part of it. The people who sat behind him were taken out of the picture.
const BASE = "/images/talks/mohamed-ali-claude-community-egypt";

const MeetupPhoto = ({ alt }: { alt: string }) => (
  <img
    src={`${BASE}-720.webp`}
    srcSet={`${BASE}-720.webp 720w, ${BASE}-1200.webp 1200w`}
    sizes="(min-width: 768px) 352px, 100vw"
    alt={alt}
    width={1200}
    height={1545}
    loading="lazy"
    decoding="async"
    className="h-auto w-full"
  />
);

export default MeetupPhoto;
