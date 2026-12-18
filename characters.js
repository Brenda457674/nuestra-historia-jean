/**
 * characters.js
 * Consistent Japanese Chibi Kawaii SVG Rigs & Animation Controller for Brenda & Jean
 * Height ratio preserved: Jean (1.74m) vs Brenda (1.54m)
 */
(function (global) {
  'use strict';

  function buildBrendaSVG() {
    return `
      <svg class="chibi-svg" viewBox="0 0 200 290" xmlns="http://www.w3.org/2000/svg" aria-label="Brenda">
        <defs>
          <linearGradient id="bHairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2a2235" />
            <stop offset="55%" stop-color="#17121f" />
            <stop offset="100%" stop-color="#0f0b14" />
          </linearGradient>
          <linearGradient id="bDressGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffd1e1" />
            <stop offset="55%" stop-color="#ff9ebb" />
            <stop offset="100%" stop-color="#ff7aa8" />
          </linearGradient>
          <linearGradient id="bSkinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fff0e8" />
            <stop offset="100%" stop-color="#ffe0d2" />
          </linearGradient>
        </defs>

        <!-- Ground shadow -->
        <ellipse cx="100" cy="274" rx="34" ry="8" fill="rgba(0,0,0,0.34)" />

        <g class="chibi-body-group">
          <!-- Back wavy shoulder-length black hair -->
          <g class="chibi-hair-back">
            <path d="M46 86 C36 115 36 150 48 168 C56 176 68 174 74 166 L126 166 C132 174 144 176 152 168 C164 150 164 115 154 86 C146 54 128 36 100 36 C72 36 54 54 46 86 Z" fill="url(#bHairGrad)" />
            <!-- Soft wavy tips -->
            <path d="M46 146 Q38 162 49 172 Q58 176 64 164" fill="url(#bHairGrad)" />
            <path d="M154 146 Q162 162 151 172 Q142 176 136 164" fill="url(#bHairGrad)" />
          </g>

          <!-- Legs & Delicate Shoes -->
          <g class="leg-left">
            <rect x="81" y="214" width="13" height="44" rx="6" fill="url(#bSkinGrad)" />
            <!-- White sock -->
            <rect x="81" y="244" width="13" height="14" rx="4" fill="#fff5f8" />
            <!-- Delicate pink Mary Jane shoe -->
            <path d="M77 256 C77 252 95 252 96 260 C97 266 77 267 77 260 Z" fill="#e85d8a" />
            <path d="M80 256 Q87 254 93 256" stroke="#ffd6e6" stroke-width="1.5" fill="none" />
          </g>

          <g class="leg-right">
            <rect x="106" y="214" width="13" height="44" rx="6" fill="url(#bSkinGrad)" />
            <rect x="106" y="244" width="13" height="14" rx="4" fill="#fff5f8" />
            <path d="M104 260 C105 252 123 252 123 256 C123 267 103 266 104 260 Z" fill="#e85d8a" />
            <path d="M107 256 Q113 254 120 256" stroke="#ffd6e6" stroke-width="1.5" fill="none" />
          </g>

          <!-- Left Arm -->
          <g class="arm-left">
            <path d="M73 154 C60 166 56 184 62 196 C66 202 74 200 76 192 C78 182 81 170 84 162 Z" fill="url(#bSkinGrad)" />
            <path d="M70 152 C63 158 60 166 64 170 L78 166 Z" fill="#ffc2d6" />
          </g>

          <!-- Pastel Pink Dress (Default) -->
          <g class="torso-dress outfit-default-group">
            <!-- Bodice -->
            <path d="M74 150 L126 150 L120 182 L80 182 Z" fill="url(#bDressGrad)" />
            <!-- White Peter Pan Collar -->
            <path d="M84 148 Q92 158 100 152 Q108 158 116 148 Z" fill="#fff7fa" />
            <!-- Cute Ribbon -->
            <path d="M94 156 L100 159 L106 156 L105 164 L100 161 L95 164 Z" fill="#ff4d88" />
            <!-- Flared Skirt -->
            <path d="M80 178 L120 178 L138 225 Q100 234 62 225 Z" fill="url(#bDressGrad)" />
            <!-- Lace hem -->
            <path d="M64 222 Q73 229 82 223 Q91 230 100 224 Q109 230 118 223 Q127 229 136 222" fill="none" stroke="#fff5f8" stroke-width="3" stroke-linecap="round" />
            <!-- Skirt fold highlights -->
            <path d="M88 182 L82 220 M100 182 L100 222 M112 182 L118 220" stroke="rgba(255,255,255,0.28)" stroke-width="1.5" stroke-linecap="round" />
          </g>

          <!-- White Wedding Dress (Scene 5) -->
          <g class="outfit-wedding-group">
            <path d="M74 150 L126 150 L120 182 L80 182 Z" fill="#fff7fb" stroke="#ffd6e6" stroke-width="1.5" />
            <path d="M84 150 Q100 160 116 150" fill="none" stroke="#ffb3c6" stroke-width="2" />
            <path d="M80 180 L120 180 L146 244 Q100 256 54 244 Z" fill="#ffffff" stroke="#ffe0ec" stroke-width="1.5" />
            <path d="M58 240 Q72 248 86 241 Q100 249 114 241 Q128 248 142 240" fill="none" stroke="#ffd6e6" stroke-width="2.5" stroke-linecap="round" />
            <!-- Small bridal bouquet -->
            <circle cx="100" cy="192" r="9" fill="#ff9ebb" />
            <circle cx="95" cy="189" r="5" fill="#fff5f8" />
            <circle cx="105" cy="190" r="5" fill="#ffd6e6" />
          </g>

          <!-- Sweet Maternity Silhouette (Scene 7) -->
          <g class="state-pregnant-group">
            <ellipse cx="105" cy="194" rx="22" ry="20" fill="#ffb3c6" />
            <path d="M83 190 Q105 182 127 190" fill="none" stroke="#ff7aa8" stroke-width="2" />
          </g>

          <!-- Right Arm -->
          <g class="arm-right">
            <path d="M127 154 C140 166 144 184 138 196 C134 202 126 200 124 192 C122 182 119 170 116 162 Z" fill="url(#bSkinGrad)" />
            <path d="M130 152 C137 158 140 166 136 170 L122 166 Z" fill="#ffc2d6" />
          </g>

          <!-- Neck -->
          <rect x="93" y="136" width="14" height="16" rx="6" fill="url(#bSkinGrad)" />

          <!-- Head Group -->
          <g class="chibi-head-group">
            <!-- Ears -->
            <ellipse cx="52" cy="102" rx="6" ry="9" fill="#ffe0d2" />
            <ellipse cx="148" cy="102" rx="6" ry="9" fill="#ffe0d2" />

            <!-- Chibi Face -->
            <path d="M53 94 C53 60 72 44 100 44 C128 44 147 60 147 94 C147 125 127 142 100 142 C73 142 53 125 53 94 Z" fill="url(#bSkinGrad)" />

            <!-- Rosy Cheeks -->
            <g class="chibi-blush">
              <ellipse cx="69" cy="112" rx="10" ry="5.5" fill="#ff85a9" opacity="0.55" />
              <ellipse cx="131" cy="112" rx="10" ry="5.5" fill="#ff85a9" opacity="0.55" />
            </g>

            <!-- Big Sparkling Anime Eyes (Open) -->
            <g class="chibi-eyes-open">
              <!-- Left Eye -->
              <ellipse cx="78" cy="98" rx="11.5" ry="13.5" fill="#231629" />
              <ellipse cx="78" cy="100" rx="9" ry="10.5" fill="#46284f" />
              <circle cx="78" cy="101" r="5" fill="#1b0f21" />
              <circle cx="73.5" cy="92.5" r="3.8" fill="#ffffff" />
              <circle cx="82.5" cy="104" r="1.9" fill="#ffd6e6" />
              <path d="M66 90 Q78 82 90 90" stroke="#160f1d" stroke-width="2.8" stroke-linecap="round" fill="none" />
              <!-- Cute eyelash -->
              <path d="M66 89 L62 85" stroke="#160f1d" stroke-width="2" stroke-linecap="round" />

              <!-- Right Eye -->
              <ellipse cx="122" cy="98" rx="11.5" ry="13.5" fill="#231629" />
              <ellipse cx="122" cy="100" rx="9" ry="10.5" fill="#46284f" />
              <circle cx="122" cy="101" r="5" fill="#1b0f21" />
              <circle cx="117.5" cy="92.5" r="3.8" fill="#ffffff" />
              <circle cx="126.5" cy="104" r="1.9" fill="#ffd6e6" />
              <path d="M110 90 Q122 82 134 90" stroke="#160f1d" stroke-width="2.8" stroke-linecap="round" fill="none" />
              <path d="M134 89 L138 85" stroke="#160f1d" stroke-width="2" stroke-linecap="round" />
            </g>

            <!-- Happy Closed Eyes (^ ^) -->
            <g class="chibi-eyes-happy">
              <path d="M67 99 Q78 88 89 99" stroke="#24162c" stroke-width="3" stroke-linecap="round" fill="none" />
              <path d="M111 99 Q122 88 133 99" stroke="#24162c" stroke-width="3" stroke-linecap="round" fill="none" />
            </g>

            <!-- Sweet Mouths -->
            <path class="mouth-gentle" d="M94 121 Q100 127 106 121" stroke="#c94c72" stroke-width="2.3" stroke-linecap="round" fill="none" />
            <path class="mouth-smile-wide" d="M92 119 Q100 131 108 119 Z" fill="#ff6b93" stroke="#b83b62" stroke-width="1.5" />

            <!-- Front Bangs & Wavy Side Locks -->
            <g class="chibi-hair-sway">
              <path d="M48 92 C48 52 72 34 100 34 C128 34 152 52 152 92 C145 76 136 68 124 68 C117 80 109 84 102 68 C94 84 84 82 76 68 C64 68 55 76 48 92 Z" fill="url(#bHairGrad)" />
              <!-- Side framing locks -->
              <path d="M50 84 C45 108 46 132 54 148 C58 132 59 112 58 92 Z" fill="url(#bHairGrad)" />
              <path d="M150 84 C155 108 154 132 146 148 C142 132 141 112 142 92 Z" fill="url(#bHairGrad)" />
              <!-- Anime hair shine -->
              <path d="M68 58 Q84 51 96 56" stroke="rgba(255,214,235,0.28)" stroke-width="3" stroke-linecap="round" fill="none" />
              <path d="M110 55 Q122 52 132 59" stroke="rgba(255,214,235,0.25)" stroke-width="2.5" stroke-linecap="round" fill="none" />
              <!-- Cute pink hair clip -->
              <rect x="122" y="64" width="13" height="5" rx="2.5" transform="rotate(18 122 64)" fill="#ff8fab" />
              <!-- Bridal Veil (Scene 5) -->
              <g class="outfit-wedding-group">
                <path d="M62 48 Q100 32 138 48" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none" />
                <circle cx="80" cy="42" r="5" fill="#ffd6e6" />
                <circle cx="100" cy="38" r="6" fill="#ffffff" />
                <circle cx="120" cy="42" r="5" fill="#ffd6e6" />
              </g>
            </g>
          </g>
        </g>
      </svg>
    `;
  }

  function buildJeanSVG() {
    return `
      <svg class="chibi-svg" viewBox="0 0 200 295" xmlns="http://www.w3.org/2000/svg" aria-label="Jean">
        <defs>
          <linearGradient id="jHairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#272638" />
            <stop offset="55%" stop-color="#15141f" />
            <stop offset="100%" stop-color="#0b0a12" />
          </linearGradient>
          <linearGradient id="jJacketGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#2d324d" />
            <stop offset="100%" stop-color="#191c2e" />
          </linearGradient>
          <linearGradient id="jPantsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#1f2233" />
            <stop offset="100%" stop-color="#11131f" />
          </linearGradient>
          <linearGradient id="jSkinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffefe6" />
            <stop offset="100%" stop-color="#f9dac9" />
          </linearGradient>
        </defs>

        <!-- Ground shadow -->
        <ellipse cx="100" cy="280" rx="38" ry="8.5" fill="rgba(0,0,0,0.36)" />

        <g class="chibi-body-group">
          <!-- Legs & Dark Shoes -->
          <g class="leg-left">
            <rect x="78" y="210" width="17" height="54" rx="7" fill="url(#jPantsGrad)" />
            <path d="M73 262 C73 257 96 257 97 265 C98 273 73 274 73 266 Z" fill="#0d0e17" />
          </g>

          <g class="leg-right">
            <rect x="105" y="210" width="17" height="54" rx="7" fill="url(#jPantsGrad)" />
            <path d="M103 265 C104 257 127 257 127 262 C127 274 102 273 103 265 Z" fill="#0d0e17" />
          </g>

          <!-- Left Arm -->
          <g class="arm-left">
            <path d="M70 150 C57 166 54 188 61 200 C65 206 74 204 76 195 C78 184 81 170 84 160 Z" fill="url(#jJacketGrad)" />
            <circle cx="67" cy="200" r="6.5" fill="url(#jSkinGrad)" />
          </g>

          <!-- Smart-Casual Dark Jacket & Shirt (Default) -->
          <g class="torso-suit outfit-default-group">
            <!-- Inner soft shirt -->
            <path d="M84 146 L116 146 L114 214 L86 214 Z" fill="#e9ecf5" />
            <!-- Dark casual jacket panels -->
            <path d="M71 146 L91 146 L92 214 L74 214 Z" fill="url(#jJacketGrad)" />
            <path d="M109 146 L129 146 L126 214 L108 214 Z" fill="url(#jJacketGrad)" />
            <!-- Jacket collar -->
            <path d="M84 146 L93 166 L87 170 L78 150 Z" fill="#3b4263" />
            <path d="M116 146 L107 166 L113 170 L122 150 Z" fill="#3b4263" />
            <!-- Subtle pocket detail -->
            <line x1="112" y1="174" x2="122" y2="174" stroke="#64709c" stroke-width="1.5" stroke-linecap="round" />
          </g>

          <!-- Elegant Black Wedding Suit (Scene 5) -->
          <g class="outfit-wedding-group">
            <path d="M84 146 L116 146 L114 214 L86 214 Z" fill="#ffffff" />
            <path d="M71 146 L93 146 L94 214 L74 214 Z" fill="#12121a" />
            <path d="M107 146 L129 146 L126 214 L106 214 Z" fill="#12121a" />
            <!-- Bow tie -->
            <path d="M92 151 L100 155 L108 151 L108 159 L100 155 L92 159 Z" fill="#ff4d88" />
            <!-- Boutonniere rose -->
            <circle cx="117" cy="170" r="4.5" fill="#ff8fab" />
          </g>

          <!-- Right Arm -->
          <g class="arm-right">
            <path d="M130 150 C143 166 146 188 139 200 C135 206 126 204 124 195 C122 184 119 170 116 160 Z" fill="url(#jJacketGrad)" />
            <circle cx="133" cy="200" r="6.5" fill="url(#jSkinGrad)" />
          </g>

          <!-- Neck -->
          <rect x="92" y="132" width="16" height="16" rx="6" fill="url(#jSkinGrad)" />

          <!-- Head Group -->
          <g class="chibi-head-group">
            <!-- Ears -->
            <ellipse cx="52" cy="98" rx="6.5" ry="9" fill="#f9dac9" />
            <ellipse cx="148" cy="98" rx="6.5" ry="9" fill="#f9dac9" />

            <!-- Chibi Face -->
            <path d="M54 90 C54 56 73 41 100 41 C127 41 146 56 146 90 C146 121 127 138 100 138 C73 138 54 121 54 90 Z" fill="url(#jSkinGrad)" />

            <!-- Soft Blush -->
            <g class="chibi-blush">
              <ellipse cx="70" cy="109" rx="9" ry="4.8" fill="#ff8fa8" opacity="0.45" />
              <ellipse cx="130" cy="109" rx="9" ry="4.8" fill="#ff8fa8" opacity="0.45" />
            </g>

            <!-- Expressive Anime Eyes (Open) -->
            <g class="chibi-eyes-open">
              <!-- Left Eye -->
              <ellipse cx="78" cy="94" rx="10.5" ry="12" fill="#1d182b" />
              <ellipse cx="78" cy="96" rx="8" ry="9.2" fill="#322c4d" />
              <circle cx="78" cy="97" r="4.5" fill="#120f1c" />
              <circle cx="74" cy="89.5" r="3.4" fill="#ffffff" />
              <circle cx="82" cy="100" r="1.7" fill="#d8e2ff" />
              <path d="M67 84 Q78 78 89 84" stroke="#14111d" stroke-width="2.6" stroke-linecap="round" fill="none" />

              <!-- Right Eye -->
              <ellipse cx="122" cy="94" rx="10.5" ry="12" fill="#1d182b" />
              <ellipse cx="122" cy="96" rx="8" ry="9.2" fill="#322c4d" />
              <circle cx="122" cy="97" r="4.5" fill="#120f1c" />
              <circle cx="118" cy="89.5" r="3.4" fill="#ffffff" />
              <circle cx="126" cy="100" r="1.7" fill="#d8e2ff" />
              <path d="M111 84 Q122 78 133 84" stroke="#14111d" stroke-width="2.6" stroke-linecap="round" fill="none" />
            </g>

            <!-- Happy Closed Eyes (^ ^) -->
            <g class="chibi-eyes-happy">
              <path d="M68 95 Q78 85 88 95" stroke="#1d182b" stroke-width="3" stroke-linecap="round" fill="none" />
              <path d="M112 95 Q122 85 132 95" stroke="#1d182b" stroke-width="3" stroke-linecap="round" fill="none" />
            </g>

            <!-- Tender Smile -->
            <path class="mouth-gentle" d="M93 118 Q100 124 107 118" stroke="#b5596d" stroke-width="2.2" stroke-linecap="round" fill="none" />
            <path class="mouth-smile-wide" d="M92 117 Q100 128 108 117 Z" fill="#ff7597" stroke="#9e4359" stroke-width="1.5" />

            <!-- Short, Neat Black Hair -->
            <g class="chibi-hair-sway">
              <path d="M49 88 C47 50 70 30 100 30 C130 30 153 50 151 88 C147 72 138 64 128 63 C121 76 113 78 106 64 C99 78 90 77 83 64 C74 75 64 74 58 64 C53 71 50 80 49 88 Z" fill="url(#jHairGrad)" />
              <!-- Neat top tuft -->
              <path d="M92 31 Q100 22 108 31" fill="url(#jHairGrad)" />
              <!-- Subtle hair highlight -->
              <path d="M70 50 Q86 43 102 47" stroke="rgba(195,215,255,0.22)" stroke-width="2.8" stroke-linecap="round" fill="none" />
              <path d="M112 48 Q123 46 132 52" stroke="rgba(195,215,255,0.18)" stroke-width="2.4" stroke-linecap="round" fill="none" />
            </g>
          </g>
        </g>
      </svg>
    `;
  }

  function buildAmitySVG() {
    return `
      <svg class="chibi-svg" viewBox="0 0 180 240" xmlns="http://www.w3.org/2000/svg" aria-label="Amity">
        <defs>
          <linearGradient id="aHairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2a2235" />
            <stop offset="60%" stop-color="#17121f" />
            <stop offset="100%" stop-color="#0f0b14" />
          </linearGradient>
          <linearGradient id="aDressGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffd6e6" />
            <stop offset="100%" stop-color="#ff9ebb" />
          </linearGradient>
          <linearGradient id="aSkinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#fff2ea" />
            <stop offset="100%" stop-color="#ffe2d4" />
          </linearGradient>
        </defs>

        <ellipse cx="90" cy="226" rx="26" ry="6" fill="rgba(0,0,0,0.3)" />

        <g class="chibi-body-group">
          <!-- Back cute black hair -->
          <g class="chibi-hair-back">
            <path d="M46 78 C38 100 40 124 50 136 L130 136 C140 124 142 100 134 78 C126 48 112 36 90 36 C68 36 54 48 46 78 Z" fill="url(#aHairGrad)" />
          </g>

          <!-- Little Legs & Shoes -->
          <g class="leg-left">
            <rect x="74" y="176" width="11" height="34" rx="5" fill="url(#aSkinGrad)" />
            <path d="M70 208 C70 204 86 204 86 211 C86 216 70 216 70 208 Z" fill="#ff6b9d" />
          </g>
          <g class="leg-right">
            <rect x="95" y="176" width="11" height="34" rx="5" fill="url(#aSkinGrad)" />
            <path d="M94 211 C94 204 110 204 110 208 C110 216 94 216 94 211 Z" fill="#ff6b9d" />
          </g>

          <!-- Little Arms -->
          <g class="arm-left">
            <path d="M66 134 C55 144 53 158 59 167 C63 172 69 170 70 163 C72 154 74 144 76 138 Z" fill="url(#aSkinGrad)" />
          </g>
          <g class="arm-right">
            <path d="M114 134 C125 144 127 158 121 167 C117 172 111 170 110 163 C108 154 106 144 104 138 Z" fill="url(#aSkinGrad)" />
          </g>

          <!-- Cute Pink Dress -->
          <path d="M70 132 L110 132 L124 184 Q90 192 56 184 Z" fill="url(#aDressGrad)" />
          <path d="M78 132 Q90 140 102 132 Z" fill="#fff7fa" />
          <circle cx="90" cy="142" r="4" fill="#ff4d88" />

          <!-- Head -->
          <g class="chibi-head-group">
            <ellipse cx="47" cy="92" rx="5.5" ry="7.5" fill="#ffe2d4" />
            <ellipse cx="133" cy="92" rx="5.5" ry="7.5" fill="#ffe2d4" />
            <path d="M48 86 C48 54 66 40 90 40 C114 40 132 54 132 86 C132 114 114 128 90 128 C66 128 48 114 48 86 Z" fill="url(#aSkinGrad)" />

            <g class="chibi-blush">
              <ellipse cx="64" cy="102" rx="8.5" ry="4.5" fill="#ff85a9" opacity="0.6" />
              <ellipse cx="116" cy="102" rx="8.5" ry="4.5" fill="#ff85a9" opacity="0.6" />
            </g>

            <!-- Big Tender Anime Eyes -->
            <g class="chibi-eyes-open">
              <ellipse cx="71" cy="89" rx="10.5" ry="12" fill="#231629" />
              <ellipse cx="71" cy="91" rx="8" ry="9.5" fill="#46284f" />
              <circle cx="67" cy="84" r="3.5" fill="#ffffff" />
              <circle cx="75" cy="95" r="1.8" fill="#ffd6e6" />

              <ellipse cx="109" cy="89" rx="10.5" ry="12" fill="#231629" />
              <ellipse cx="109" cy="91" rx="8" ry="9.5" fill="#46284f" />
              <circle cx="105" cy="84" r="3.5" fill="#ffffff" />
              <circle cx="113" cy="95" r="1.8" fill="#ffd6e6" />
            </g>

            <g class="chibi-eyes-happy">
              <path d="M61 90 Q71 80 81 90" stroke="#24162c" stroke-width="2.8" stroke-linecap="round" fill="none" />
              <path d="M99 90 Q109 80 119 90" stroke="#24162c" stroke-width="2.8" stroke-linecap="round" fill="none" />
            </g>

            <path class="mouth-gentle" d="M85 110 Q90 116 95 110" stroke="#c94c72" stroke-width="2.2" stroke-linecap="round" fill="none" />
            <path class="mouth-smile-wide" d="M83 109 Q90 119 97 109 Z" fill="#ff6b93" stroke="#b83b62" stroke-width="1.3" />

            <!-- Bangs & Little Pink Bow -->
            <g class="chibi-hair-sway">
              <path d="M44 82 C44 48 64 32 90 32 C116 32 136 48 136 82 C128 68 118 62 108 62 C102 72 95 74 90 62 C85 74 78 72 72 62 C62 62 52 68 44 82 Z" fill="url(#aHairGrad)" />
              <path d="M62 52 Q76 46 88 50" stroke="rgba(255,214,235,0.28)" stroke-width="2.5" stroke-linecap="round" fill="none" />
              <!-- Cute little twin bow -->
              <path d="M108 42 L116 38 L116 46 Z M124 42 L116 38 L116 46 Z" fill="#ff6b9d" />
              <circle cx="116" cy="42" r="3" fill="#ffd6e6" />
            </g>
          </g>
        </g>
      </svg>
    `;
  }

  class CharacterController {
    constructor(brendaEl, jeanEl, amityEl) {
      this.brendaEl = brendaEl;
      this.jeanEl = jeanEl;
      this.amityEl = amityEl;
      this.brendaEl.innerHTML = buildBrendaSVG();
      this.jeanEl.innerHTML = buildJeanSVG();
      if (this.amityEl) {
        this.amityEl.innerHTML = buildAmitySVG();
      }
    }

    resetClasses(el) {
      let base = 'actor actor-brenda';
      if (el === this.jeanEl) base = 'actor actor-jean';
      if (el === this.amityEl) base = 'actor actor-amity';
      el.className = base;
    }

    setActor(el, opts = {}) {
      if (!el) return;
      this.resetClasses(el);
      const {
        x = 0, // px offset from center
        y = 0,
        scale = 1,
        walking = false,
        pose = '', // 'hold-hand', 'hug', 'sit', 'play', 'umbrella'
        mood = '', // 'happy', 'laugh'
        outfit = '', // 'wedding'
        pregnant = false,
        faceLeft = false,
        headTilt = '', // 'left', 'right'
        blushStrong = false,
        opacity = 1
      } = opts;

      if (walking) el.classList.add('is-walking');
      if (pose) el.classList.add(`pose-${pose}`);
      if (mood) el.classList.add(`mood-${mood}`);
      if (outfit) el.classList.add(`outfit-${outfit}`);
      if (pregnant) el.classList.add('state-pregnant');
      if (faceLeft) el.classList.add('face-left');
      if (headTilt) el.classList.add(`head-tilt-${headTilt}`);
      if (blushStrong) el.classList.add('blush-strong');

      el.style.opacity = String(opacity);
      el.style.transform = `translateX(calc(-50% + ${x}px)) translateY(${y}px) scale(${scale})`;
    }

    hideAmity() {
      if (this.amityEl) {
        this.amityEl.classList.add('hidden');
      }
    }

    setCouple({ brenda = {}, jean = {}, amity = null }) {
      this.setActor(this.brendaEl, brenda);
      this.setActor(this.jeanEl, jean);
      if (amity && this.amityEl) {
        this.amityEl.classList.remove('hidden');
        this.setActor(this.amityEl, amity);
      } else {
        this.hideAmity();
      }
    }
  }

  global.CharacterController = CharacterController;
})(window);
