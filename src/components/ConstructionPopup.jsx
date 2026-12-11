
import React, { useEffect, useState } from "react";
import "../styles/constructionPopup.css";

function ConstructionPopup() {
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, []);

  const closePopup = () => {
    if (closing) return;

    setClosing(true);

    window.setTimeout(() => {
      setVisible(false);
      setClosing(false);
    }, 300);
  };

  useEffect(() => {
    if (!visible) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") closePopup();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [visible, closing]);

  if (!visible) return null;

  return (
    <div
      className={`construction-overlay ${closing ? "is-closing" : ""}`}
      onMouseDown={closePopup}
    >
      <section
        className="construction-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="construction-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          className="construction-dialog__close"
          onClick={closePopup}
          aria-label="Close popup"
          type="button"
        >
          ×
        </button>

        <div className="construction-dialog__label">
          <span className="construction-dialog__dot" />
          A LITTLE INTERRUPTION
        </div>

        {/* ANIMATED CAT */}

        <div className="construction-cat">
          <svg
            className="construction-cat__svg"
            viewBox="0 0 300 260"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="A playful cat hanging from a tree branch"
          >
            {/* BRANCH */}
            <g>
              <path
                d="M25 42 C90 30 175 35 275 17"
                fill="none"
                stroke="#574c3e"
                strokeWidth="13"
                strokeLinecap="round"
              />

              <path
                d="M75 35 Q65 12 48 8"
                fill="none"
                stroke="#574c3e"
                strokeWidth="6"
                strokeLinecap="round"
              />

              <path
                d="M220 27 Q235 4 254 5"
                fill="none"
                stroke="#574c3e"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>

            {/* CAT */}
            <g className="construction-cat__swing">
              {/* TAIL */}
              <path
                className="construction-cat__tail"
                d="M160 165 C205 170 211 215 185 222 C165 226 159 207 176 201"
                fill="none"
                stroke="#b5a18a"
                strokeWidth="13"
                strokeLinecap="round"
              />

              {/* BODY */}
              <ellipse
                cx="145"
                cy="157"
                rx="38"
                ry="54"
                fill="#c9b69e"
              />

              <ellipse
                cx="145"
                cy="160"
                rx="23"
                ry="35"
                fill="#e9dfd1"
              />

              {/* ARMS */}
              <path
                d="M118 102 Q99 78 91 49"
                fill="none"
                stroke="#c9b69e"
                strokeWidth="17"
                strokeLinecap="round"
              />

              <path
                d="M169 103 Q188 75 202 43"
                fill="none"
                stroke="#c9b69e"
                strokeWidth="17"
                strokeLinecap="round"
              />

              {/* PAWS */}
              <ellipse cx="90" cy="45" rx="13" ry="10" fill="#c9b69e" />
              <ellipse cx="204" cy="39" rx="13" ry="10" fill="#c9b69e" />

              {/* HEAD */}
              <g className="construction-cat__head">
                <circle cx="145" cy="91" r="39" fill="#c9b69e" />

                {/* EARS */}
                <path d="M115 69 L111 37 Q131 44 136 61" fill="#c9b69e" />
                <path d="M155 61 Q168 42 183 38 L176 73" fill="#c9b69e" />

                <path d="M119 58 L117 45 L130 60" fill="#d68e89" />
                <path d="M163 60 L177 45 L172 65" fill="#d68e89" />

                {/* EYES */}
                <g className="construction-cat__eyes">
                  <ellipse cx="132" cy="88" rx="4" ry="6" fill="#29251f" />
                  <ellipse cx="158" cy="88" rx="4" ry="6" fill="#29251f" />
                </g>

                {/* BLINK */}
                <g className="construction-cat__blink">
                  <path
                    d="M126 89 Q132 95 138 89"
                    fill="none"
                    stroke="#29251f"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M152 89 Q158 95 164 89"
                    fill="none"
                    stroke="#29251f"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </g>

                {/* NOSE */}
                <path
                  d="M141 98 Q145 94 149 98 Q145 105 141 98"
                  fill="#b87978"
                />

                {/* MOUTH */}
                <path
                  d="M145 104 Q140 111 135 105 M145 104 Q150 111 155 105"
                  fill="none"
                  stroke="#59483e"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* WHISKERS */}
                <g
                  fill="none"
                  stroke="#766457"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M111 98 L130 101 M110 106 L130 105" />
                  <path d="M160 101 L180 98 M160 105 L181 107" />
                </g>
              </g>

              {/* FEET */}
              <ellipse cx="125" cy="208" rx="12" ry="9" fill="#c9b69e" />
              <ellipse cx="155" cy="210" rx="12" ry="9" fill="#c9b69e" />
            </g>

            {/* SPARKLES */}
            <g className="construction-cat__sparkles" fill="#a18c71">
              <path d="M48 115 L52 126 L63 130 L52 134 L48 145 L44 134 L33 130 L44 126 Z" />
              <path d="M240 111 L243 119 L251 122 L243 125 L240 133 L237 125 L229 122 L237 119 Z" />
            </g>
          </svg>
        </div>

        {/* MESSAGE */}

        <div className="construction-dialog__message">
          <span className="construction-dialog__eyebrow">
            WELL, THIS IS AWKWARD.
          </span>

          <h2 id="construction-title">Whoops!</h2>

          <h3>You caught us mid-build.</h3>

          <p className="construction-dialog__description">
            This is just a little glimpse of what's coming.
            The real website is still under construction.
          </p>

          <div className="construction-dialog__note">
            <span>✳</span>
            <p>
              The cat is supervising development.
              Unfortunately, it keeps walking over the keyboard.
            </p>
          </div>

          <p className="construction-dialog__thanks">
            Thanks for being curious. Come back soon!
          </p>
        </div>

        <button
          className="construction-dialog__button"
          onClick={closePopup}
          type="button"
        >
          ALRIGHT, BACK TO EXPLORING
          <span>↗</span>
        </button>

        <div className="construction-dialog__footer">
          <span>STILL FIGURING THINGS OUT</span>
          <span>© AKASH</span>
        </div>
      </section>
    </div>
  );
}

export default ConstructionPopup;
