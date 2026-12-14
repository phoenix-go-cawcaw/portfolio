import { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";

const GUIDE_STORAGE_KEY = "phoenix-sun-moon-guide-seen";

/**
 * A translucent pink-red sun in the hero sky that morphs into a pale
 * moon when clicked. Built as two stacked layers (sun / moon) that
 * crossfade via opacity rather than animating the `background` property
 * directly — browsers don't reliably interpolate between two different
 * gradients on a plain `transition: background`, but opacity always
 * transitions smoothly, so this is the robust way to get a real morph.
 */
const SunMoon = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const [showGuide, setShowGuide] = useState(
    () => window.localStorage.getItem(GUIDE_STORAGE_KEY) !== "true"
  );

  useEffect(() => {
    if (showGuide) window.localStorage.setItem(GUIDE_STORAGE_KEY, "true");
  }, [showGuide]);

  return (
    <div className="absolute top-[13%] right-[13%] md:right-[16%] z-20 w-14 h-14 md:w-20 md:h-20">
      <button
        type="button"
        onClick={() => {
          toggleTheme();
          setShowGuide(false);
        }}
        aria-label={isDark ? "Switch to daytime" : "Switch to nighttime"}
        className="sun-moon relative z-10 w-full h-full rounded-full border-0 p-0 cursor-pointer"
      >
        <span
          className="sun-moon-layer"
          style={{
            background:
              "radial-gradient(circle at 36% 34%, hsl(350 85% 80%) 0%, hsl(4 72% 58%) 55%, hsl(4 72% 58% / 0) 100%)",
            boxShadow: "0 0 34px hsl(4 72% 58% / 0.4), 0 0 70px hsl(350 85% 72% / 0.28)",
            opacity: isDark ? 0 : 0.58,
          }}
        />
        <span
          className="sun-moon-layer"
          style={{
            background:
              "radial-gradient(circle at 36% 34%, hsl(45 40% 94%) 0%, hsl(220 22% 84%) 55%, hsl(220 22% 84% / 0) 100%)",
            boxShadow: "0 0 34px hsl(45 35% 88% / 0.55), 0 0 70px hsl(220 30% 75% / 0.32)",
            opacity: isDark ? 0.92 : 0,
          }}
        />
      </button>
      {showGuide && (
        <svg
          className="sun-moon-guide"
          viewBox="0 0 240 190"
          aria-hidden="true"
        >
          <path
            className="sun-moon-guide-circle"
            d="M119 43 C146 41 166 62 167 91 C169 121 150 145 121 147 C91 149 73 128 72 98 C70 68 89 46 119 43Z"
          />
          <path
            className="sun-moon-guide-arrow"
            d="M43 143 C48 124 59 111 78 106 M78 106 L70 104 M78 106 L74 114"
          />
          <text className="sun-moon-guide-text" x="14" y="170">click me</text>
        </svg>
      )}
    </div>
  );
};

export default SunMoon;