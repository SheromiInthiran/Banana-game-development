import { useState } from 'react'

export default function DancingBanana({
  mood = 'dancing',
  onTickle,
  size = 'normal',
  showSpeech = true,
}) {
  const [isTickled, setIsTickled] = useState(false)

  const handlePointerDown = () => {
    setIsTickled(true)
    if (onTickle) onTickle()
    setTimeout(() => setIsTickled(false), 1400)
  }

  // Active mood (tickle overrides temporary mood)
  const effectiveMood = isTickled ? 'celebrating' : mood

  // Speech bubble text based on mood
  let speechText = 'Hey friend! Tap me to dance! 🍌🎵'
  if (effectiveMood === 'curious') {
    speechText = "What's your jungle explorer name? 🌴✨"
  } else if (effectiveMood === 'hiding') {
    speechText = "I won't peek at your secret key! 🙈🍌"
  } else if (effectiveMood === 'celebrating') {
    speechText = 'BANANA DANCE PARTY! YAHOOO! 🎉💃'
  }

  return (
    <div
      className={`dancing-banana-container mood-${effectiveMood} size-${size}`}
      onClick={handlePointerDown}
      title="Click Benny to tickle him!"
    >
      {/* Speech Bubble (shown only when showSpeech is true and size is normal) */}
      {showSpeech && size === 'normal' && (
        <div className="banana-speech-bubble" aria-live="polite">
          <span className="speech-icon">
            {effectiveMood === 'hiding'
              ? '🙈'
              : effectiveMood === 'curious'
                ? '🧐'
                : effectiveMood === 'celebrating'
                  ? '⭐'
                  : '🍌'}
          </span>
          <span className="speech-text">{speechText}</span>
          <div className="speech-arrow" />
        </div>
      )}

      {/* Main Mascot SVG - Authentic Original Crescent Banana Shape */}
      <div className="banana-mascot-wrapper">
        <svg
          viewBox="0 0 280 340"
          className="banana-mascot-svg"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* 1. Main Realistic Banana Body Gradient (Ripe Golden Yellow) */}
            <linearGradient id="bananaRealBodyGrad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#fff875" />
              <stop offset="25%" stopColor="#ffd826" />
              <stop offset="65%" stopColor="#f5ab00" />
              <stop offset="100%" stopColor="#cc7a00" />
            </linearGradient>

            {/* 2. Banana Outer Dorsal Ridge Shadow Gradient */}
            <linearGradient id="bananaDorsalShadow" x1="0%" y1="0%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#ffd52c" />
              <stop offset="70%" stopColor="#e59300" />
              <stop offset="100%" stopColor="#b36200" />
            </linearGradient>

            {/* 3. Banana Inner Belly Highlight Gradient */}
            <linearGradient id="bananaBellyHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#fff8a6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ffea6c" stopOpacity="0" />
            </linearGradient>

            {/* 4. Banana Stem Gradient (Realistic Green to Yellow-Brown) */}
            <linearGradient id="bananaStemRealGrad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#4d7c0f" />
              <stop offset="35%" stopColor="#65a30d" />
              <stop offset="75%" stopColor="#84cc16" />
              <stop offset="100%" stopColor="#b48206" />
            </linearGradient>

            {/* 5. Cut Stem Cap Gradient */}
            <linearGradient id="stemCapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3f6212" />
              <stop offset="100%" stopColor="#1e3a08" />
            </linearGradient>

            {/* 6. Banana Blossom Tip (Dark Brown Bottom Tip) */}
            <linearGradient id="bananaTipGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#451a03" />
              <stop offset="100%" stopColor="#1c0b02" />
            </linearGradient>

            {/* 7. Jungle Sneaker Gradient */}
            <linearGradient id="jungleShoeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#55e672" />
              <stop offset="70%" stopColor="#1ea844" />
              <stop offset="100%" stopColor="#0d6926" />
            </linearGradient>

            {/* 8. Soft Shadow Blur */}
            <filter id="bananaShadowBlur" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
            </filter>
          </defs>

          {/* Ground Contact Shadow */}
          <ellipse
            cx="140"
            cy="325"
            rx="66"
            ry="12"
            fill="rgba(18, 56, 26, 0.32)"
            filter="url(#bananaShadowBlur)"
            className="banana-ground-shadow"
          />

          {/* Dancing Legs & Jungle Sneakers */}
          <g className="banana-legs-group">
            {/* Left Leg */}
            <g className="banana-leg banana-leg-left">
              <path
                d="M 116 250 Q 106 280 98 304"
                stroke="#c27700"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
              <g className="banana-shoe shoe-left">
                <path
                  d="M 72 304 C 72 294, 100 292, 114 302 C 120 306, 122 316, 116 320 C 106 324, 72 324, 72 304 Z"
                  fill="url(#jungleShoeGrad)"
                />
                <path
                  d="M 70 316 C 70 316, 96 318, 118 315 C 122 318, 120 323, 116 325 C 96 326, 70 325, 70 316 Z"
                  fill="#ffffff"
                  stroke="#dddddd"
                  strokeWidth="1.5"
                />
                <ellipse cx="78" cy="309" rx="7" ry="6" fill="#ffffff" />
                <line x1="92" y1="301" x2="102" y2="304" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="94" y1="307" x2="104" y2="310" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            </g>

            {/* Right Leg */}
            <g className="banana-leg banana-leg-right">
              <path
                d="M 160 250 Q 170 280 182 304"
                stroke="#c27700"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
              <g className="banana-shoe shoe-right">
                <path
                  d="M 166 302 C 180 292, 208 294, 208 304 C 208 324, 174 324, 164 320 C 158 316, 160 306, 166 302 Z"
                  fill="url(#jungleShoeGrad)"
                />
                <path
                  d="M 162 315 C 184 318, 210 316, 210 316 C 210 325, 184 326, 164 325 C 160 323, 158 318, 162 315 Z"
                  fill="#ffffff"
                  stroke="#dddddd"
                  strokeWidth="1.5"
                />
                <ellipse cx="202" cy="309" rx="7" ry="6" fill="#ffffff" />
                <line x1="178" y1="304" x2="188" y2="301" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="176" y1="310" x2="186" y2="307" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            </g>
          </g>

          {/* Main Torso: Authentic Crescent-Curved Banana */}
          <g className="banana-torso-group">
            {/* 1. Main Classic Crescent Banana Body */}
            <path
              d="M 112 45 C 168 48, 232 108, 226 182 C 220 240, 172 278, 114 288 C 104 290, 96 286, 94 280 C 130 250, 156 208, 152 160 C 148 112, 122 68, 98 46 C 102 44, 108 44, 112 45 Z"
              fill="url(#bananaRealBodyGrad)"
              stroke="#9e6600"
              strokeWidth="4"
              strokeLinejoin="round"
              className="banana-body-shape"
            />

            {/* 2. Outer Dorsal Curve Shadow Facet (Natural 3D Banana Plane) */}
            <path
              d="M 112 45 C 168 48, 232 108, 226 182 C 220 240, 172 278, 114 288 C 158 266, 204 218, 208 168 C 212 112, 165 58, 112 45 Z"
              fill="url(#bananaDorsalShadow)"
              opacity="0.5"
            />

            {/* 3. Outer Longitudinal Ridge Line (Crisp Banana Facet Edge) */}
            <path
              d="M 106 46 C 152 64, 204 118, 198 182 C 192 232, 152 268, 108 286"
              fill="none"
              stroke="#d97706"
              strokeWidth="2.8"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* 4. Inner Belly Longitudinal Ridge Line */}
            <path
              d="M 100 46 C 132 82, 172 135, 168 195 C 164 238, 134 266, 100 284"
              fill="none"
              stroke="#ca8a04"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.65"
            />

            {/* 5. Specular 3D Sun Highlight along the Curved Back */}
            <path
              d="M 118 60 C 156 75, 202 122, 196 172 C 192 196, 182 210, 176 210 C 178 190, 190 162, 184 125 C 178 95, 148 74, 118 60 Z"
              fill="url(#bananaBellyHighlight)"
              opacity="0.8"
            />
            <circle cx="126" cy="74" r="5" fill="#ffffff" opacity="0.9" />
            <circle cx="136" cy="88" r="3" fill="#ffffff" opacity="0.75" />

            {/* 6. Subtle Realistic Sugar Spots (Natural Ripening Marks) */}
            <g className="banana-sugar-spots">
              <ellipse cx="204" cy="138" rx="2.8" ry="1.8" fill="#78350f" opacity="0.4" />
              <ellipse cx="212" cy="164" rx="2.5" ry="1.6" fill="#78350f" opacity="0.45" />
              <ellipse cx="198" cy="208" rx="3" ry="2" fill="#78350f" opacity="0.38" />
              <ellipse cx="178" cy="242" rx="2.4" ry="1.7" fill="#78350f" opacity="0.4" />
              <ellipse cx="140" cy="268" rx="2" ry="1.4" fill="#78350f" opacity="0.35" />
              <ellipse cx="130" cy="72" rx="2.2" ry="1.5" fill="#78350f" opacity="0.3" />
            </g>

            {/* 7. Realistic Green Banana Stem */}
            <g className="banana-stem-crown">
              {/* Stem Body */}
              <path
                d="M 98 46 C 94 30, 100 16, 108 8 C 117 10, 120 22, 112 45 Z"
                fill="url(#bananaStemRealGrad)"
                stroke="#1e3a08"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Cut Stem End Cap */}
              <ellipse cx="108" cy="8" rx="5.5" ry="3" fill="url(#stemCapGrad)" stroke="#1e3a08" strokeWidth="1.2" />
              <ellipse cx="108" cy="8" rx="3" ry="1.5" fill="#5c2e0b" />
              {/* Greenish Ripening Hue at Stem Base */}
              <path
                d="M 98 46 C 104 43, 110 43, 114 47 C 120 54, 110 64, 102 61 C 97 57, 96 50, 98 46 Z"
                fill="#84cc16"
                opacity="0.45"
              />
              {/* Cute Tropical Blossom Accent */}
              <g className="stem-jungle-flower">
                <circle cx="118" cy="24" r="6" fill="#ff477e" />
                <circle cx="118" cy="24" r="2.8" fill="#ffe135" />
              </g>
            </g>

            {/* 8. Blossom End Bottom Tip (Dark Brown Tip of Banana) */}
            <path
              d="M 94 280 C 88 286, 92 293, 102 291 C 106 288, 100 282, 94 280 Z"
              fill="url(#bananaTipGrad)"
              stroke="#1c0b02"
              strokeWidth="1.5"
            />

            {/* 9. Rosy Cheeks */}
            <ellipse cx="132" cy="174" rx="12" ry="7" fill="#ff7675" opacity="0.6" filter="url(#bananaShadowBlur)" />
            <ellipse cx="194" cy="174" rx="12" ry="7" fill="#ff7675" opacity="0.6" filter="url(#bananaShadowBlur)" />

            {/* 10. Expressive Mascot Face on Front Curve */}
            <g className="banana-face">
              {/* Eyes */}
              <g className="banana-eyes">
                {/* Left Eye */}
                <g className="banana-eye eye-left">
                  <ellipse cx="145" cy="146" rx="14" ry="19" fill="#ffffff" stroke="#2c1e18" strokeWidth="3.2" />
                  <g className="banana-pupil pupil-left">
                    <circle cx="147" cy="147" r="8.5" fill="#2c1e18" />
                    <circle cx="143" cy="143" r="3.4" fill="#ffffff" />
                    <circle cx="150" cy="150" r="1.6" fill="#ffffff" />
                  </g>
                  {/* Blink Eyelid */}
                  <ellipse cx="145" cy="146" rx="14" ry="19" className="eyelid-blink" fill="#f5b800" />
                </g>

                {/* Right Eye */}
                <g className="banana-eye eye-right">
                  <ellipse cx="180" cy="146" rx="14" ry="19" fill="#ffffff" stroke="#2c1e18" strokeWidth="3.2" />
                  <g className="banana-pupil pupil-right">
                    <circle cx="178" cy="147" r="8.5" fill="#2c1e18" />
                    <circle cx="174" cy="143" r="3.4" fill="#ffffff" />
                    <circle cx="181" cy="150" r="1.6" fill="#ffffff" />
                  </g>
                  {/* Blink Eyelid */}
                  <ellipse cx="180" cy="146" rx="14" ry="19" className="eyelid-blink" fill="#f5b800" />
                </g>
              </g>

              {/* Eyebrows */}
              <path
                d="M 136 122 Q 146 116 156 122"
                stroke="#5c3b06"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                className="eyebrow eyebrow-left"
              />
              <path
                d="M 170 122 Q 180 116 190 122"
                stroke="#5c3b06"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
                className="eyebrow eyebrow-right"
              />

              {/* Cheerful Smile */}
              <g className="banana-mouth">
                {effectiveMood === 'celebrating' ? (
                  /* Wide cheering open mouth */
                  <g>
                    <path
                      d="M 148 174 Q 165 212 182 174 Z"
                      fill="#4a0f0a"
                      stroke="#2c1e18"
                      strokeWidth="3"
                    />
                    <path d="M 155 188 Q 165 180 175 188 Q 165 206 155 188 Z" fill="#ff5d7d" />
                    <path d="M 160 174 L 170 174 L 168 180 L 162 180 Z" fill="#ffffff" />
                  </g>
                ) : (
                  /* Cheerful happy smile */
                  <g>
                    <path
                      d="M 148 175 Q 164 198 180 175"
                      fill="#4a0f0a"
                      stroke="#2c1e18"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path d="M 157 183 Q 164 190 171 183 Z" fill="#ff5d7d" />
                    <path d="M 145 173 Q 147 178 144 181" stroke="#b37200" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                    <path d="M 183 173 Q 181 178 184 181" stroke="#b37200" strokeWidth="2.2" strokeLinecap="round" fill="none" />
                  </g>
                )}
              </g>
            </g>
          </g>

          {/* Animated Cartoon Arms with White Gloves */}
          <g className="banana-arms-group">
            {/* Left Arm & Puffy White Glove */}
            <g className="banana-arm arm-left">
              <path
                d="M 112 165 Q 68 185 64 215"
                stroke="#c27700"
                strokeWidth="9"
                strokeLinecap="round"
                fill="none"
                className="arm-path-left"
              />
              <g className="banana-glove glove-left">
                <ellipse cx="64" cy="215" rx="8" ry="4.5" fill="#f0f0f0" stroke="#d5d5d5" strokeWidth="1.8" />
                <circle cx="60" cy="226" r="11" fill="#ffffff" stroke="#2c1e18" strokeWidth="2" />
                <circle cx="50" cy="221" r="5.5" fill="#ffffff" stroke="#2c1e18" strokeWidth="1.6" />
                <circle cx="67" cy="233" r="4.5" fill="#ffffff" stroke="#2c1e18" strokeWidth="1.6" />
              </g>
            </g>

            {/* Right Arm & Puffy White Glove */}
            <g className="banana-arm arm-right">
              <path
                d="M 188 165 Q 228 185 232 215"
                stroke="#c27700"
                strokeWidth="9"
                strokeLinecap="round"
                fill="none"
                className="arm-path-right"
              />
              <g className="banana-glove glove-right">
                <ellipse cx="230" cy="215" rx="8" ry="4.5" fill="#f0f0f0" stroke="#d5d5d5" strokeWidth="1.8" />
                <circle cx="234" cy="226" r="11" fill="#ffffff" stroke="#2c1e18" strokeWidth="2" />
                <circle cx="243" cy="221" r="5.5" fill="#ffffff" stroke="#2c1e18" strokeWidth="1.6" />
                <circle cx="227" cy="233" r="4.5" fill="#ffffff" stroke="#2c1e18" strokeWidth="1.6" />
              </g>
            </g>

            {/* OVER-EYES HANDS (When password field is focused: "No peeking! 🙈") */}
            {effectiveMood === 'hiding' && (
              <g className="hiding-hands-overlay">
                {/* Left hand over left eye */}
                <g className="peeking-hand-left">
                  <ellipse cx="145" cy="146" rx="16" ry="13" fill="#ffffff" stroke="#2c1e18" strokeWidth="2.5" />
                  <circle cx="133" cy="141" r="6" fill="#ffffff" stroke="#2c1e18" strokeWidth="2" />
                  <line x1="140" y1="137" x2="140" y2="153" stroke="#dddddd" strokeWidth="1.8" />
                  <line x1="149" y1="137" x2="149" y2="153" stroke="#dddddd" strokeWidth="1.8" />
                </g>
                {/* Right hand over right eye */}
                <g className="peeking-hand-right">
                  <ellipse cx="180" cy="146" rx="16" ry="13" fill="#ffffff" stroke="#2c1e18" strokeWidth="2.5" />
                  <circle cx="192" cy="141" r="6" fill="#ffffff" stroke="#2c1e18" strokeWidth="2" />
                  <line x1="176" y1="137" x2="176" y2="153" stroke="#dddddd" strokeWidth="1.8" />
                  <line x1="185" y1="137" x2="185" y2="153" stroke="#dddddd" strokeWidth="1.8" />
                </g>
              </g>
            )}
          </g>
        </svg>
      </div>

      {/* Jungle Mound Platform (shown only in normal size) */}
      {size === 'normal' && (
        <div className="mascot-stage-mound">
          <div className="stage-grass-patch" />
        </div>
      )}
    </div>
  )
}
