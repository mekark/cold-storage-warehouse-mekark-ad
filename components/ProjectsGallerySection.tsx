import ShowAt from "@/components/ShowAt";
import Image from "next/image";
import { manrope } from "@/lib/fonts";
import ScaledCanvas from "@/components/ScaledCanvas";

const DESIGN_WIDTH = 1920;

const VIEW_ALL_HREF = "https://www.mekark.com/projects/completed-projects";

type Tile = {
  src: string;
  alt: string;
  /** Rounded corner of the tile in the Figma grid (only outer-style corners are rounded) */
  radiusClass: string;
  /** Tailwind classes positioning the <img> inside the tile (Figma crop) */
  imageClass: string;
  /** Optional desktop-only caption overlay (Figma: name, area, location over a bottom gradient) */
  caption?: { name: string; area: string; location: string };
};

// 2 x 2 grid, left-to-right / top-to-bottom
const TILES: Tile[] = [
  {
    src: "/Images/gallery/c2-oliver.webp",
    alt: "Aerial view of the large white Oliver Valves warehouse with loading docks",
    radiusClass: "rounded-tl-[32px]",
    imageClass: "absolute top-[-2.5%] left-[-5.01%] size-[104.97%] max-w-none",
    caption: { name: "Oliver Valves", area: "65,000", location: "Chennai, Tamil Nadu" },
  },
  {
    src: "/Images/gallery/c4-mipl.webp",
    alt: "Modern PEB warehouse with striped glazed facade",
    radiusClass: "rounded-tr-[32px]",
    imageClass: "absolute top-0 left-[0.02%] h-[101.74%] w-[101.65%] max-w-none",
    caption: { name: "MIPL", area: "85,000", location: "Chennai, Tamil Nadu" },
  },
  {
    src: "/Images/gallery/c5-sunset.webp",
    alt: "Long warehouse with orange trim at sunset in a logistics park",
    radiusClass: "rounded-bl-[32px]",
    imageClass: "absolute inset-0 size-full max-w-none object-cover",
    caption: { name: "JK Tyres", area: "150,000", location: "Chennai, Tamil Nadu" },
  },
  {
    src: "/Images/gallery/c6-ns.webp",
    alt: "Aerial view of the NS Instruments warehouse with a rooftop solar installation",
    radiusClass: "rounded-br-[32px]",
    imageClass: "absolute inset-0 size-full max-w-none object-cover",
    caption: { name: "NS Instruments", area: "1,75,000", location: "Sri City, Andhra Pradesh" },
  },
];

function Heading() {
  return (
    <div className="flex flex-col items-start gap-[14px]">
      <div className="flex w-full flex-col gap-[13px] font-bold">
        <h2 className="text-[40px] leading-[1.05] whitespace-nowrap text-[#0F172A] sm:text-[52px] min-[1024px]:text-[66px]! min-[1024px]:leading-[60px]!">
          Completed <span className="text-[#ED1D23]">Projects</span>
        </h2>
      </div>
    </div>
  );
}

function ViewAllButton({ className }: { className: string }) {
  return (
    <a
      href={VIEW_ALL_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center bg-[#C4161C] text-center font-extrabold whitespace-nowrap text-[#F5F5F5] drop-shadow-[0px_8.809px_17.618px_rgba(196,22,28,0.3)] ${className}`}
    >
      View All →
    </a>
  );
}

function CompactCaption({ caption, small }: { caption: NonNullable<Tile["caption"]>; small?: boolean }) {
  const hasArea = /^\d/.test(caption.area);
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <div className={`absolute right-0 bottom-0 left-0 flex flex-col text-white ${small ? "gap-[6px] p-[14px]" : "gap-[8px] p-[18px]"}`}>
        <p className={`font-semibold ${small ? "text-[17px]" : "text-[20px]"}`}>{caption.name}</p>
        <div className="h-px w-full bg-white/80" />
        <div className="flex items-center gap-[8px]">
          <p className={`whitespace-nowrap font-medium ${small ? "text-[12px]" : "text-[14px]"}`}>
            {hasArea && (
              <span className={`font-extrabold ${small ? "text-[18px]" : "text-[22px]"}`}>{caption.area}</span>
            )}{" "}
            Sq.ft.
          </p>
          <div className={`w-[2px] shrink-0 bg-[#ED1D23] ${small ? "h-[16px]" : "h-[20px]"}`} />
          <p className={`font-medium ${small ? "text-[11px]" : "text-[13px]"}`}>{caption.location}</p>
        </div>
      </div>
    </>
  );
}

export default function ProjectsGallerySection() {
  return (
    <section className={`${manrope.className} w-full bg-[#F9F6F7]`}>
      {/* DESKTOP: exact Figma frame, scaled to the viewport */}
      <ShowAt at={["desktop"]}>
        <div className="hidden min-[1024px]:block">
          <ScaledCanvas designWidth={DESIGN_WIDTH} minWidth={1024}>
            <div className="flex w-[1920px] flex-col items-start gap-[52px] bg-[#F9F6F7] px-[80px] py-[52px]">
              <Heading />

              <div className="grid h-[1002px] w-full grid-cols-2 grid-rows-2 gap-[25px]">
                {TILES.map((tile) => (
                  <div
                    key={tile.src}
                    className={`relative overflow-hidden bg-[#D9D9D9] ${tile.radiusClass}`}
                  >
                    <Image
                      src={tile.src}
                      alt={tile.alt}
                      width={1672}
                      height={941}
                      sizes="46vw"
                      className={tile.imageClass}
                    />
                    {tile.caption && (
                      <>
                        <div className="pointer-events-none absolute inset-0 shadow-[inset_0px_-150px_80.7px_0px_#00000099]" />
                        <div className="absolute top-[374px] left-[60px] flex flex-col items-start gap-[5px] text-white">
                          <p className="text-[24px] font-semibold">{tile.caption.name}</p>
                          <div className="h-px w-[481px] origin-left rotate-[0.77deg] bg-white" />
                          <div className="flex items-center justify-center gap-[10px]">
                            <p className="text-[24px] font-medium whitespace-nowrap">
                              {/* Figma: real figures are 32px extrabold; masked "*******" stays 24px medium */}
                              {/^\d/.test(tile.caption.area) ? (
                                <span className="text-[32px] font-extrabold">{tile.caption.area}</span>
                              ) : (
                                tile.caption.area
                              )}{" "}
                              Sq.ft.
                            </p>
                            <div className="h-[24px] w-[2px] bg-[#ED1D23]" />
                            <p className="text-[18px] font-medium whitespace-nowrap">
                              {tile.caption.location}
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </ScaledCanvas>
        </div>
      </ShowAt>

      {/* MOBILE (below 640px) */}
      <ShowAt at={["mobile"]}>
        <div className="flex flex-col gap-[24px] px-[20px] py-[32px] sm:hidden">
          <div className="flex w-full flex-col gap-[12px]">
            <div className="flex w-full flex-col gap-[8px] font-bold">
              <h2 className="text-[24px] leading-[32px] whitespace-nowrap text-[#0F172A]">
                Completed <span className="text-[#ED1D23]">Projects</span>
              </h2>
            </div>
          </div>

          <div className="flex w-full flex-col gap-[16px]">
            {TILES.map((tile) => (
              <div
                key={tile.src}
                className="relative aspect-[1672/941] w-full overflow-hidden rounded-[16px] bg-[#D9D9D9]"
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="100vw"
                  quality={60}
                  className="object-cover"
                />
                {tile.caption && <CompactCaption caption={tile.caption} small />}
              </div>
            ))}
          </div>
        </div>
      </ShowAt>

      {/* TABLET (640px - 1023px) */}
      <ShowAt at={["tablet"]}>
        <div className="hidden px-10 py-16 sm:max-[1023px]:block">
          <Heading />

          <div className="mt-8 grid grid-cols-2 gap-4">
            {TILES.map((tile) => (
              <div
                key={tile.src}
                className="relative aspect-[1672/941] overflow-hidden rounded-[16px] bg-[#D9D9D9]"
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="50vw"
                  className="object-cover"
                />
                {tile.caption && <CompactCaption caption={tile.caption} />}
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <ViewAllButton className="rounded-[8.809px] px-10 py-4 text-[20px]" />
          </div>
        </div>
      </ShowAt>
    </section>
  );
}
