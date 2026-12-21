import { Reveal } from "./ui";

export function UiPreview() {
  return (
    <section id="pac-preview" className="bg-[#FFF5EA] pt-24 pb-12 sm:pt-32 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="text-center">
          <span className="kt-sticker-sm inline-block rounded-full bg-[#ECE3FF] px-3.5 py-1 text-xs font-extrabold tracking-[0.12em] uppercase">
            UI preview
          </span>
          <h2 className="kt-display mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.9] text-[#141217]">
            Built natively.
            <br />
            Zero webview.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[18px] font-medium leading-[1.55] text-[#141217]/80">
            Home, Queue, Recently played, Downloads, Radio, Podcasts, and Stats — drawn natively in C++20 so it opens instantaneously.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12">
          <div className="kt-sticker overflow-hidden rounded-[28px] bg-[#141217]">
            <div className="flex items-center justify-between border-b-[2.5px] border-[#141217] bg-[#ECE3FF] px-5 py-3 text-xs font-extrabold tracking-[0.12em] uppercase text-[#141217]">
              <span>pac · Desktop App</span>
              <span>Native C++20</span>
            </div>
            <img
              src="/images/pac-ui-preview.jpg"
              alt="PAC desktop application interface showing Home, Now playing, Recently played, and Queue"
              className="block h-auto w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
