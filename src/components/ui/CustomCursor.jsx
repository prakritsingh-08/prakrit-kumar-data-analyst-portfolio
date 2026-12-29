import { useEffect, useRef } from "react";

const COLORS = [
  "bg-pink-500 shadow-[0_0_8px_#ec4899]",
  "bg-cyan-400 shadow-[0_0_8px_#22d3ee]",
  "bg-yellow-400 shadow-[0_0_8px_#facc15]",
  "bg-green-400 shadow-[0_0_8px_#4ade80]",
  "bg-purple-500 shadow-[0_0_8px_#a855f7]",
  "bg-orange-500 shadow-[0_0_8px_#f97316]",
];

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const root = document.documentElement;
    const hide = ["cursor-none", "[&_*]:!cursor-none"];
    root.classList.add(...hide);

    let last = 0;
    let prevX = null, prevY = null;

   let colorIndex = 0;

const bubble = (x, y, dirX, dirY) => {
  const el = document.createElement("span");
  const size = 7;
  const color = COLORS[colorIndex++ % COLORS.length];
  el.className = `pointer-events-none fixed z-[9998] rounded-full ${color}`;
  Object.assign(el.style, {
    left: `${x - size / 2}px`,
    top: `${y - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
  });
  document.body.appendChild(el);

  el.animate(
    [
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      {
        transform: `translate(${-dirX * 30}px, ${-dirY * 30 + 35}px) scale(0.1)`,
        opacity: 0,
      },
    ],
    { duration: 1400, easing: "linear" }
  ).onfinish = () => el.remove();
};
    const move = (e) => {
      const { clientX: x, clientY: y } = e;
      cursorRef.current.style.transform = `translate(${x}px, ${y}px)`;

      if (prevX !== null && e.timeStamp - last > 20) {
        const dx = x - prevX;
        const dy = y - prevY;
        const len = Math.hypot(dx, dy);
        if (len > 0) {
          bubble(x + 4, y + 8, dx / len, dy / len);
          last = e.timeStamp;
        }
      }
      prevX = x;
      prevY = y;
    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
      root.classList.remove(...hide);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden [@media(pointer:fine)]:block"
      style={{ transform: "translate(-100px, -100px)" }}
    >
      <svg
        width="12"
        height="16"
        viewBox="0 0 22 30"
        className="-translate-x-px -translate-y-px drop-shadow-[0_0_4px_#22d3ee]"
      >
        <path d="M1 1 L18 20 L10 19 L5 28 Z" fill="#fff" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </div>
  );
}