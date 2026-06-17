import { useState } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

// ── Personal photo imports ─────────────────────────────────────────────────
// To add more photos later:
//   1. Drop the file into src/imports/
//   2. Add one import line below
//   3. Add one entry to the IMAGES array
// Everything else (columns, infinite scroll) adapts automatically.

import photo01 from "@/imports/073A03DB-C825-4996-87E7-A6ECB5CA13E9.JPG";
import photo02 from "@/imports/293D284A-53F4-4E38-A225-BDCAE2D4ECFC.JPG";
import photo03 from "@/imports/1417E0B4-5481-4588-A73D-16A3936C2D9D.JPG";
import photo04 from "@/imports/6a78d119-0f36-4ae9-8ebf-6a743d917180.jpg";
import photo05 from "@/imports/32c3cad8-e7ea-4b47-bfc7-84decc94acdb.jpg";
import photo06 from "@/imports/958234E5-9AD9-4A4B-BCBC-0CF3827D001F.jpg";
import photo07 from "@/imports/cec8808b-8a47-4fbc-b5bf-76b15dc235fb.jpg";
import photo08 from "@/imports/IMG_0277.jpeg";
import photo09 from "@/imports/IMG_0284.jpeg";
import photo10 from "@/imports/IMG_2005.jpeg";

// Hero: the MTR kiss — her warm smile in the foreground, most intimate shot
const HERO_SRC = photo03;
const HERO_ALT = "a tender kiss and her warm smile";

// ── Collage image list — append new entries here ───────────────────────────
const IMAGES = [
  { src: photo01, alt: "Hong Kong harbour night together" },
  { src: photo02, alt: "making a heart at Victoria Harbour" },
  { src: photo03, alt: "subway kiss" },
  { src: photo04, alt: "formal dinner evening" },
  { src: photo05, alt: "her funny candid face" },
  { src: photo06, alt: "cute selfie with glasses and mask" },
  { src: photo07, alt: "vintage store" },
  { src: photo08, alt: "flower bouquet" },
  { src: photo09, alt: "couple with flowers" },
  { src: photo10, alt: "smiling with a platypus plushie" },
];

// ── Column distribution — works for any N images ───────────────────────────
const NUM_COLS = 3;

function intoCols<T>(arr: T[], n: number): T[][] {
  const cols: T[][] = Array.from({ length: n }, () => []);
  arr.forEach((item, i) => cols[i % n].push(item));
  return cols;
}

const COLUMNS = intoCols(IMAGES, NUM_COLS);
// Alternating directions + slightly different speeds create depth
const COL_DURATIONS_S = [34, 26, 30];
const COL_REVERSE = [false, true, false];

// ── Default card message — tap the card to edit ────────────────────────────
const DEFAULT_MESSAGE =
  "To my dearest love,\n\nWords could never capture how much you mean to me. Every single day with you is a gift — and today, your birthday, I celebrate the most beautiful soul I have ever known.\n\nYou make my whole world luminous simply by being in it.\n\nHappy Birthday, my love. ♡";

// ── Scroll Column ──────────────────────────────────────────────────────────

interface ImgItem { src: string; alt: string; }

function ScrollColumn({
  images,
  duration,
  reverse,
}: {
  images: ImgItem[];
  duration: number;
  reverse: boolean;
}) {
  // Duplicate for seamless infinite loop regardless of image count
  const doubled = [...images, ...images];
  return (
    <div style={{ flex: 1, overflow: "hidden", minWidth: 0 }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "5px",
          animationName: reverse ? "bdayDown" : "bdayUp",
          animationDuration: `${duration}s`,
          animationTimingFunction: "linear",
          animationIterationCount: "infinite",
          willChange: "transform",
        }}
      >
        {doubled.map((img, i) => (
          <div
            key={i}
            style={{
              flexShrink: 0,
              borderRadius: "3px",
              overflow: "hidden",
              background: "#130d06",
            }}
          >
            <ImageWithFallback
              src={img.src}
              alt={img.alt}
              style={{
                width: "100%",
                // Tall enough for portrait photos, scales with viewport width
                height: "clamp(130px, 38vw, 260px)",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────

export default function App() {
  const [flipped, setFlipped] = useState(false);
  const [message, setMessage] = useState(DEFAULT_MESSAGE);

  return (
    <>
      <style>{`
        /* iOS Safari: lock viewport, kill bounce scroll */
        html, body {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          overflow: hidden;
          overscroll-behavior: none;
        }

        *, *::before, *::after {
          box-sizing: border-box;
          -webkit-tap-highlight-color: transparent;
        }

        @keyframes bdayUp {
          from { transform: translateY(0); }
          to   { transform: translateY(-50%); }
        }
        @keyframes bdayDown {
          from { transform: translateY(-50%); }
          to   { transform: translateY(0); }
        }
        @keyframes bdayPulse {
          0%, 100% { opacity: 0.28; }
          50%       { opacity: 0.62; }
        }
        @keyframes bdayFadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes bdayShimmer {
          0%, 100% { opacity: 0.5; }
          50%       { opacity: 1; }
        }

        .bday-msg {
          background: transparent;
          border: none;
          resize: none;
          width: 100%;
          font-family: 'EB Garamond', Georgia, serif;
          color: #3a2518;
          line-height: 1.85;
          cursor: text;
          /* ensure text is selectable on iOS */
          -webkit-user-select: text;
          user-select: text;
        }
        .bday-msg:focus { outline: none; }

        /* hide scrollbar on the inner card while keeping scroll */
        .card-inner::-webkit-scrollbar { display: none; }
        .card-inner { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Root: position:fixed prevents iOS bounce */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          overflow: "hidden",
          perspective: "1100px",
          background: "#0c0907",
          fontFamily: "'EB Garamond', Georgia, serif",
        }}
      >
        {/* ── 3-D Flip Container ─────────────────────────────────────────── */}
        <div
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            transformStyle: "preserve-3d",
            transition: "transform 1.45s cubic-bezier(0.645, 0.045, 0.355, 1.000)",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >

          {/* ════ FRONT — Hero / Card Cover ════ */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              cursor: "pointer",
            } as React.CSSProperties}
            onClick={() => setFlipped(true)}
          >
            {/* Full-bleed hero photo — cropped to feature her face */}
            <ImageWithFallback
              src={HERO_SRC}
              alt={HERO_ALT}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                // Shift crop: her smiling face center-right, upper portion of frame
                objectPosition: "62% 12%",
              }}
            />

            {/* Bottom-heavy gradient: face visible top, text readable bottom */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(12,9,7,0.98) 0%, rgba(12,9,7,0.75) 28%, rgba(12,9,7,0.15) 52%, transparent 70%)",
              }}
            />

            {/* Birthday text — anchored to bottom */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "0 clamp(20px, 6vw, 36px) clamp(72px, 12svh, 100px)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                animation: "bdayFadeUp 1.3s ease both 0.25s",
              }}
            >
              {/* Gold ornament */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  marginBottom: "18px",
                  animation: "bdayShimmer 4.5s ease infinite",
                }}
              >
                <div style={{ width: "44px", height: "1px", background: "linear-gradient(to right, transparent, #c9943a)" }} />
                <span style={{ fontFamily: "'EB Garamond', Georgia, serif", color: "#c9943a", fontSize: "17px", fontStyle: "italic" }}>
                  ♡
                </span>
                <div style={{ width: "44px", height: "1px", background: "linear-gradient(to left, transparent, #c9943a)" }} />
              </div>

              {/* Main title */}
              <h1
                style={{
                  fontFamily: "'Italiana', Georgia, serif",
                  fontSize: "clamp(50px, 13.5vw, 88px)",
                  color: "#f0e6d3",
                  letterSpacing: "0.05em",
                  lineHeight: 0.92,
                  fontWeight: 400,
                  textAlign: "center",
                  margin: 0,
                  textShadow: "0 2px 32px rgba(0,0,0,0.85)",
                }}
              >
                Happy<br />Birthday
              </h1>

              {/* Gold subtitle */}
              <p
                style={{
                  fontFamily: "'EB Garamond', Georgia, serif",
                  fontSize: "clamp(14px, 4vw, 21px)",
                  color: "#c9943a",
                  fontStyle: "italic",
                  letterSpacing: "0.07em",
                  marginTop: "14px",
                  marginBottom: 0,
                  textShadow: "0 1px 10px rgba(0,0,0,0.7)",
                }}
              >
                to the love of my life
              </p>

              {/* Lower ornament */}
              <div style={{ display: "flex", alignItems: "center", gap: "14px", marginTop: "18px" }}>
                <div style={{ width: "54px", height: "1px", background: "linear-gradient(to right, transparent, rgba(201,148,58,0.52))" }} />
                <span style={{ color: "rgba(201,148,58,0.58)", fontSize: "8px", letterSpacing: "0.28em" }}>✦</span>
                <div style={{ width: "54px", height: "1px", background: "linear-gradient(to left, transparent, rgba(201,148,58,0.52))" }} />
              </div>
            </div>

            {/* Tap hint */}
            <p
              style={{
                position: "absolute",
                bottom: "clamp(18px, 4svh, 36px)",
                left: 0,
                right: 0,
                textAlign: "center",
                fontFamily: "'EB Garamond', Georgia, serif",
                fontSize: "10px",
                color: "rgba(240,230,211,0.42)",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                margin: 0,
                animation: "bdayPulse 2.8s ease infinite",
              }}
            >
              tap anywhere to open
            </p>
          </div>

          {/* ════ BACK — Photo Collage + Greeting Card ════ */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              overflow: "hidden",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              background: "#0c0907",
              cursor: "pointer",
            } as React.CSSProperties}
            onClick={() => setFlipped(false)}
          >
            {/* Scrolling photo columns */}
            <div style={{ position: "absolute", inset: 0, display: "flex", gap: "5px", padding: "5px" }}>
              {COLUMNS.map((imgs, i) => (
                <ScrollColumn
                  key={i}
                  images={imgs}
                  duration={COL_DURATIONS_S[i]}
                  reverse={COL_REVERSE[i]}
                />
              ))}
            </div>

            {/* Dark base overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(12,9,7,0.46)",
                pointerEvents: "none",
              }}
            />
            {/* Radial vignette — darkens edges, keeps center lively */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(ellipse at center, transparent 25%, rgba(12,9,7,0.6) 100%)",
                pointerEvents: "none",
              }}
            />
            {/* Top edge fade */}
            <div
              style={{
                position: "absolute",
                top: 0, left: 0, right: 0,
                height: "90px",
                background: "linear-gradient(to bottom, rgba(12,9,7,0.95), transparent)",
                pointerEvents: "none",
              }}
            />
            {/* Bottom edge fade */}
            <div
              style={{
                position: "absolute",
                bottom: 0, left: 0, right: 0,
                height: "90px",
                background: "linear-gradient(to top, rgba(12,9,7,0.95), transparent)",
                pointerEvents: "none",
              }}
            />

            {/* ── Greeting Card ── */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "clamp(12px, 4vw, 24px)",
              }}
              // Stop tap-to-close when interacting with the card
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  background: "#fdf8f0",
                  borderRadius: "2px",
                  // Fits iPhone 12 (390px) perfectly; scales up on larger screens
                  width: "min(340px, 88vw)",
                  maxHeight: "78svh",
                  // Layered box-shadow creates the inset border effect
                  boxShadow:
                    "0 18px 60px rgba(0,0,0,0.78), " +
                    "0 0 0 1px rgba(201,148,58,0.38), " +
                    "0 0 0 8px #fdf8f0, " +
                    "0 0 0 9px rgba(201,148,58,0.22)",
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  cursor: "auto",
                }}
              >
                {/* Inner content with gold hairline border */}
                <div
                  className="card-inner"
                  style={{
                    margin: "11px",
                    border: "1px solid rgba(201,148,58,0.3)",
                    display: "flex",
                    flexDirection: "column",
                    padding: "clamp(18px, 5vw, 26px) clamp(16px, 4.5vw, 22px) clamp(14px, 4vw, 20px)",
                    overflowY: "auto",
                    flex: 1,
                    WebkitOverflowScrolling: "touch",
                  } as React.CSSProperties}
                >
                  {/* Card header */}
                  <div style={{ textAlign: "center", marginBottom: "14px", flexShrink: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                      <div style={{ flex: 1, height: "1px", background: "rgba(201,148,58,0.42)" }} />
                      <span style={{ fontFamily: "'EB Garamond', Georgia, serif", color: "#c9943a", fontSize: "15px" }}>
                        ♡
                      </span>
                      <div style={{ flex: 1, height: "1px", background: "rgba(201,148,58,0.42)" }} />
                    </div>

                    <h2
                      style={{
                        fontFamily: "'Italiana', Georgia, serif",
                        fontSize: "clamp(23px, 6.8vw, 34px)",
                        color: "#2a1508",
                        fontWeight: 400,
                        letterSpacing: "0.05em",
                        lineHeight: 1.05,
                        margin: 0,
                      }}
                    >
                      Happy Birthday
                    </h2>

                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "12px" }}>
                      <div style={{ flex: 1, height: "1px", background: "rgba(201,148,58,0.26)" }} />
                      <span style={{ color: "rgba(201,148,58,0.58)", fontSize: "7px", letterSpacing: "0.2em" }}>
                        ✦
                      </span>
                      <div style={{ flex: 1, height: "1px", background: "rgba(201,148,58,0.26)" }} />
                    </div>
                  </div>

                  {/* Editable message — tap to write */}
                  <textarea
                    className="bday-msg"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={8}
                    style={{
                      fontSize: "clamp(13px, 3.7vw, 15px)",
                      flex: 1,
                      minHeight: "110px",
                    }}
                  />

                  {/* Card footer */}
                  <div style={{ textAlign: "center", marginTop: "12px", flexShrink: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div style={{ flex: 1, height: "1px", background: "rgba(201,148,58,0.2)" }} />
                      <span
                        style={{
                          fontFamily: "'EB Garamond', Georgia, serif",
                          color: "#9a7455",
                          fontSize: "clamp(11px, 3.2vw, 13px)",
                          fontStyle: "italic",
                          letterSpacing: "0.06em",
                          whiteSpace: "nowrap",
                        }}
                      >
                        with all my love
                      </span>
                      <div style={{ flex: 1, height: "1px", background: "rgba(201,148,58,0.2)" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tap hint */}
            <p
              style={{
                position: "absolute",
                bottom: "clamp(12px, 3svh, 24px)",
                left: 0,
                right: 0,
                textAlign: "center",
                fontFamily: "'EB Garamond', Georgia, serif",
                fontSize: "10px",
                color: "rgba(240,230,211,0.3)",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                margin: 0,
                pointerEvents: "none",
                animation: "bdayPulse 3s ease infinite",
              }}
            >
              tap outside to close
            </p>
          </div>

        </div>
      </div>
    </>
  );
}
