import { useEffect, useRef, useState, type RefObject } from "react";
import { useReducedMotion } from "motion/react";

interface StringGeometry {
  width: number;
  height: number;
  path: string;
  total: number;
}

export function KiteString({ rootRef }: { rootRef: RefObject<HTMLDivElement | null> }) {
  const reduced = useReducedMotion();
  const [geom, setGeom] = useState<StringGeometry | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const coinRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const build = () => {
      if (window.innerWidth < 1024 || !rootRef.current) {
        setGeom(null);
        return;
      }
      const w = rootRef.current.clientWidth;
      const h = rootRef.current.scrollHeight;
      const x0 = Math.min(w - 36, w / 2 + 540);
      const y0 = Math.min(340, window.innerHeight * 0.34);
      const xEnd = Math.min(w - 44, w / 2 + 460);
      const yEnd = Math.max(y0 + 200, h - 380);

      const pts: [number, number][] = [];
      const steps = 14;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = y0 + (yEnd - y0) * t;
        const sway = Math.sin(t * Math.PI * 5) * 16;
        const x = x0 + (xEnd - x0) * t + sway;
        pts.push([Math.round(x), Math.round(y)]);
      }

      let d = `M ${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) {
        const [px, py] = pts[i - 1];
        const [cx, cy] = pts[i];
        const mx = (px + cx) / 2;
        const my = (py + cy) / 2;
        d += ` Q ${px} ${py}, ${mx} ${my}`;
      }
      const last = pts[pts.length - 1];
      d += ` T ${last[0]} ${last[1]}`;

      const probe = document.createElementNS("http://www.w3.org/2000/svg", "path");
      probe.setAttribute("d", d);
      const total = probe.getTotalLength();

      setGeom({ width: w, height: h, path: d, total });
    };

    build();
    const ro = new ResizeObserver(build);
    if (rootRef.current) ro.observe(rootRef.current);
    window.addEventListener("resize", build);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", build);
    };
  }, [rootRef]);

  useEffect(() => {
    if (!geom || !pathRef.current || !coinRef.current) return;
    const pathEl = pathRef.current;
    const coinEl = coinRef.current;

    const sync = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = reduced ? 1 : Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const drawn = progress * geom.total;

      pathEl.style.strokeDashoffset = `${(geom.total - drawn).toFixed(1)}`;

      const pt = pathEl.getPointAtLength(drawn);
      const prev = pathEl.getPointAtLength(Math.max(0, drawn - 6));
      const rot = reduced ? 0 : Math.max(-20, Math.min(20, (pt.x - prev.x) * 2.4));

      coinEl.style.transform = `translate3d(${(pt.x - 22).toFixed(1)}px, ${(pt.y - 22).toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [geom, reduced]);

  if (!geom) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block" aria-hidden="true">
      <svg
        width={geom.width}
        height={geom.height}
        viewBox={`0 0 ${geom.width} ${geom.height}`}
        className="block h-full w-full"
      >
        <path
          ref={pathRef}
          d={geom.path}
          fill="none"
          stroke="#141217"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeDasharray={geom.total}
          strokeDashoffset={geom.total}
        />
      </svg>

      <div
        ref={coinRef}
        style={{ willChange: "transform" }}
        className="kt-sticker-sm absolute left-0 top-0 grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-[#FFF5EA] p-1"
      >
        <div className="grid h-full w-full place-items-center rounded-full border border-dashed border-[#141217]/30 bg-[#ECE3FF]/70 p-0.5">
          <img
            src="/images/pac-logo.png"
            alt=""
            className="h-full w-full object-contain mix-blend-multiply"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
