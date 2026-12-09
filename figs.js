/* Figuras interativas detalhadas (substituem os desenhos simples do conteudo.js).
   Cada parte clicável tem class="part" e data-p igual às chaves de FIG[k].p.
   Os ids dos gradientes têm prefixo por figura para não colidir. */
(()=>{
if(typeof FIG==="undefined")return;
const S=(k,svg)=>{if(FIG[k])FIG[k].svg=svg};

/* ---------------- CORAÇÃO ---------------- */
S("coracao",`<svg viewBox="0 0 320 300" role="img" aria-label="Coração em vista frontal">
<defs>
 <radialGradient id="hc-r" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#ff9a9a"/><stop offset=".55" stop-color="#d9404a"/><stop offset="1" stop-color="#8a1c26"/></radialGradient>
 <radialGradient id="hc-b" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#b8c6ff"/><stop offset=".55" stop-color="#5a74e6"/><stop offset="1" stop-color="#2b3c96"/></radialGradient>
 <linearGradient id="hc-ao" x1="0" x2="1"><stop offset="0" stop-color="#b8242f"/><stop offset=".45" stop-color="#ff7d7d"/><stop offset="1" stop-color="#a51f2a"/></linearGradient>
 <linearGradient id="hc-ap" x1="0" x2="1"><stop offset="0" stop-color="#3349b0"/><stop offset=".45" stop-color="#8ea4ff"/><stop offset="1" stop-color="#2f43a6"/></linearGradient>
 <linearGradient id="hc-vc" x1="0" x2="1"><stop offset="0" stop-color="#2a3a8f"/><stop offset=".5" stop-color="#6f86f0"/><stop offset="1" stop-color="#2a3a8f"/></linearGradient>
 <radialGradient id="hc-sa"><stop offset="0" stop-color="#fff7c2"/><stop offset=".5" stop-color="#ffd84d"/><stop offset="1" stop-color="#ffd84d" stop-opacity="0"/></radialGradient>
 <radialGradient id="hc-in" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#5a0f17"/><stop offset="1" stop-color="#2b060b"/></radialGradient>
</defs>
<!-- veias cavas (decoração) -->
<path d="M84 16h30v108H84z" fill="url(#hc-vc)" opacity=".95"/><ellipse cx="99" cy="16" rx="15" ry="5" fill="#26337d"/>
<path d="M92 226h26v58H92z" fill="url(#hc-vc)" opacity=".9"/>
<g class="part" data-p="aorta">
 <path d="M146 150C140 78 154 36 192 34C232 32 250 60 250 96V176H226V98C226 74 214 60 194 60C172 60 166 84 170 150Z" fill="url(#hc-ao)"/>
 <path d="M174 40V6h14v32M196 34V2h14v34M220 40V10h13v38" fill="url(#hc-ao)"/>
 <ellipse cx="181" cy="6" rx="7" ry="3" fill="#7d1520"/><ellipse cx="203" cy="2" rx="7" ry="3" fill="#7d1520"/><ellipse cx="226.5" cy="10" rx="6.5" ry="3" fill="#7d1520"/>
 <path d="M160 70C166 50 180 42 196 42" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>
</g>
<g class="part" data-p="ap">
 <path d="M140 172C132 136 140 112 162 102L184 112C168 122 162 140 166 172Z" fill="url(#hc-ap)"/>
 <path d="M174 106C204 96 236 104 268 114L265 130C236 120 206 118 180 124Z" fill="url(#hc-ap)"/>
 <path d="M154 106C122 98 92 100 58 110L61 126C92 118 122 118 150 122Z" fill="url(#hc-ap)"/>
 <path d="M146 150C142 128 150 114 164 106" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>
</g>
<g class="beat">
 <g class="part" data-p="ad">
  <path d="M60 158C52 120 82 104 110 112C128 118 136 140 132 166C128 196 104 210 80 204C64 198 62 180 60 158Z" fill="url(#hc-b)"/>
  <path d="M112 112C124 100 142 108 140 124C136 132 126 128 120 122Z" fill="#6b84f2"/>
  <path d="M74 140C80 128 94 124 104 128" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>
 </g>
 <g class="part" data-p="ae">
  <path d="M226 140C248 128 272 138 270 160C268 176 250 182 236 176C226 170 222 152 226 140Z" fill="url(#hc-r)"/>
  <path d="M232 150C238 142 250 140 258 144" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/>
 </g>
 <g class="part" data-p="vd">
  <path d="M86 206C108 214 128 196 134 170L168 176C178 214 172 256 150 286C120 270 94 240 86 206Z" fill="url(#hc-b)"/>
  <path d="M100 214Q120 226 132 200M106 234Q128 244 144 214M118 254Q138 260 152 232" stroke="#2b3c96" stroke-opacity=".35" stroke-width="2" fill="none"/>
 </g>
 <g class="part" data-p="ve">
  <path d="M168 176C190 166 220 170 238 178C262 188 270 214 258 240C244 268 196 292 150 286C172 256 178 214 168 176Z" fill="url(#hc-r)"/>
  <path d="M190 200Q214 212 236 196M186 226Q214 238 244 220M176 252Q204 262 236 246" stroke="#8a1c26" stroke-opacity=".35" stroke-width="2" fill="none"/>
  <path d="M232 192C246 200 252 214 248 226" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none" stroke-linecap="round"/>
 </g>
 <!-- sulco interventricular com artéria coronária e gordura -->
 <path d="M166 172C176 210 172 250 150 286" stroke="#f3d27a" stroke-opacity=".55" stroke-width="9" fill="none" stroke-linecap="round" pointer-events="none"/>
 <path d="M166 172C176 210 172 250 150 286" stroke="#c8202c" stroke-width="2.6" fill="none" pointer-events="none"/>
 <path d="M168 196l12 6M172 226l12 4M164 252l12 2" stroke="#c8202c" stroke-width="1.6" pointer-events="none"/>
 <path d="M134 172C112 186 98 196 86 206" stroke="#f3d27a" stroke-opacity=".5" stroke-width="7" fill="none" pointer-events="none"/>
 <path d="M134 172C112 186 98 196 86 206" stroke="#c8202c" stroke-width="2" fill="none" pointer-events="none"/>
 <!-- janela de corte mostrando a valva mitral -->
 <g class="part" data-p="mitral">
  <circle cx="214" cy="214" r="19" fill="url(#hc-in)" stroke="#fff" stroke-opacity=".7" stroke-width="2" stroke-dasharray="3 3"/>
  <path d="M199 212C206 204 214 204 214 214C214 222 206 224 199 218Z" fill="#fff4c2"/>
  <path d="M229 212C222 204 214 204 214 214C214 222 222 224 229 218Z" fill="#ffe08a"/>
  <path d="M206 222l-4 10M222 222l4 10M214 222v10" stroke="#f5e3c0" stroke-width="1.2"/>
 </g>
</g>
<g class="part" data-p="sa"><circle cx="104" cy="118" r="12" fill="url(#hc-sa)"><animate attributeName="r" values="9;14;9" dur="1.1s" repeatCount="indefinite"/></circle><circle cx="104" cy="118" r="4.5" fill="#ffd84d" stroke="#fff" stroke-width="1.2"/></g>
</svg>`);

/* ---------------- PULMÕES ---------------- */
S("pulmao",`<svg viewBox="0 0 320 300" role="img" aria-label="Sistema respiratório">
<defs>
 <radialGradient id="pl-l" cx="45%" cy="35%" r="75%"><stop offset="0" stop-color="#ffd0da"/><stop offset=".6" stop-color="#f48aa2"/><stop offset="1" stop-color="#c2536f"/></radialGradient>
 <pattern id="pl-t" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#b8456b" opacity=".25"/><circle cx="6" cy="6" r=".9" fill="#fff" opacity=".25"/></pattern>
 <linearGradient id="pl-tr" x1="0" x2="1"><stop offset="0" stop-color="#9fb0d8"/><stop offset=".5" stop-color="#e6ecff"/><stop offset="1" stop-color="#9fb0d8"/></linearGradient>
 <linearGradient id="pl-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e88a5a"/><stop offset="1" stop-color="#a84f2a"/></linearGradient>
 <radialGradient id="pl-a" cx="40%" cy="35%"><stop offset="0" stop-color="#fff0f3"/><stop offset="1" stop-color="#f08aa0"/></radialGradient>
</defs>
<path d="M150 120C136 150 140 200 160 214C182 206 186 160 172 124Z" fill="#e25b6a" opacity=".35"/>
<g class="breath">
 <g class="part" data-p="pd">
  <path d="M136 78C92 76 56 132 50 214C66 236 112 238 136 224C144 206 142 150 142 104Z" fill="url(#pl-l)"/>
  <path d="M136 78C92 76 56 132 50 214C66 236 112 238 136 224C144 206 142 150 142 104Z" fill="url(#pl-t)"/>
  <path d="M60 150C86 146 112 140 140 132M54 190C84 170 112 168 138 172" stroke="#b8456b" stroke-width="2" fill="none" opacity=".7"/>
  <path d="M82 104C70 120 64 140 62 158" stroke="#fff" stroke-opacity=".45" stroke-width="5" fill="none" stroke-linecap="round"/>
 </g>
 <g class="part" data-p="pe">
  <path d="M184 78C228 76 266 132 270 214C254 236 210 238 186 224C190 212 176 206 172 190C188 176 182 150 178 104Z" fill="url(#pl-l)"/>
  <path d="M184 78C228 76 266 132 270 214C254 236 210 238 186 224C190 212 176 206 172 190C188 176 182 150 178 104Z" fill="url(#pl-t)"/>
  <path d="M186 118C214 140 240 170 262 196" stroke="#b8456b" stroke-width="2" fill="none" opacity=".7"/>
  <path d="M238 104C250 120 256 140 258 158" stroke="#fff" stroke-opacity=".45" stroke-width="5" fill="none" stroke-linecap="round"/>
 </g>
</g>
<g class="part" data-p="traq">
 <path d="M150 8h20v94h-20z" fill="url(#pl-tr)"/>
 <path d="M150 14h20M150 24h20M150 34h20M150 44h20M150 54h20M150 64h20M150 74h20M150 84h20M150 94h20" stroke="#8394c4" stroke-width="3"/>
 <path d="M146 2h28l-2 8h-24z" fill="#c9d2ee"/>
</g>
<g class="part" data-p="bronq" fill="none" stroke-linecap="round">
 <path d="M160 100L132 122L108 136M132 122L118 160L96 176M118 160L122 194M108 136L84 140M160 100L188 122L212 136M188 122L200 160L224 178M200 160L196 196M212 136L236 142" stroke="#8aa0dc" stroke-width="7"/>
 <path d="M108 136L94 126M96 176L80 186M84 140L70 150M122 194L112 206M212 136L226 124M224 178L240 186M236 142L252 152M196 196L206 208" stroke="#8aa0dc" stroke-width="4"/>
 <path d="M160 100L132 122M160 100L188 122" stroke="#eef2ff" stroke-width="2"/>
</g>
<g class="part" data-p="alv">
 <circle cx="58" cy="262" r="34" fill="#fff" fill-opacity=".85" stroke="#f472a6" stroke-width="2"/>
 <path d="M96 176L76 232" stroke="#f472a6" stroke-width="1.5" stroke-dasharray="3 3"/>
 <path d="M58 232v14" stroke="#8aa0dc" stroke-width="5" stroke-linecap="round"/>
 <g fill="url(#pl-a)" stroke="#d9637e" stroke-width="1.2"><circle cx="46" cy="256" r="10"/><circle cx="66" cy="254" r="10"/><circle cx="40" cy="274" r="10"/><circle cx="58" cy="272" r="10"/><circle cx="76" cy="270" r="9"/><circle cx="54" cy="288" r="8"/><circle cx="70" cy="286" r="8"/></g>
 <path d="M34 262C44 250 60 262 70 250M36 280C50 268 66 282 80 266M46 292C56 282 70 292 78 282" stroke="#e5484d" stroke-width="1.3" fill="none"/>
 <path d="M30 270C46 286 60 266 82 280" stroke="#5b7cfa" stroke-width="1.3" fill="none"/>
</g>
<g class="part" data-p="diaf">
 <path d="M30 238C80 196 240 196 290 238L290 250C240 212 80 212 30 250Z" fill="url(#pl-d)"/>
 <path d="M60 226Q160 190 260 226" stroke="#ffc7a8" stroke-opacity=".6" stroke-width="2" fill="none"/>
</g>
</svg>`);

/* ---------------- RIM ---------------- */
S("rim",`<svg viewBox="0 0 320 300" role="img" aria-label="Rim em corte">
<defs>
 <radialGradient id="rm-c" cx="40%" cy="40%" r="70%"><stop offset="0" stop-color="#e0907a"/><stop offset=".7" stop-color="#b9563f"/><stop offset="1" stop-color="#7f3122"/></radialGradient>
 <linearGradient id="rm-m" x1="0" x2="1"><stop offset="0" stop-color="#8f3a2c"/><stop offset="1" stop-color="#c66a52"/></linearGradient>
 <linearGradient id="rm-p" x1="0" x2="1"><stop offset="0" stop-color="#ffe39a"/><stop offset="1" stop-color="#f0b84a"/></linearGradient>
 <pattern id="rm-g" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="#ffd2c4" opacity=".55"/><circle cx="8" cy="7" r="1" fill="#6e2418" opacity=".4"/></pattern>
</defs>
<path d="M120 22C40 18 18 116 38 182C58 252 150 254 160 204C164 176 140 160 142 136C144 112 166 102 164 70C162 40 146 24 120 22Z" fill="#6e2a1e"/>
<g class="part" data-p="cort">
 <path d="M120 30C48 26 28 116 46 180C64 242 146 244 152 202C154 178 132 162 134 136C136 110 158 98 156 70C154 44 142 32 120 30Z" fill="url(#rm-c)"/>
 <path d="M120 30C48 26 28 116 46 180C64 242 146 244 152 202C154 178 132 162 134 136C136 110 158 98 156 70C154 44 142 32 120 30Z" fill="url(#rm-g)"/>
 <path d="M70 60C56 82 50 110 52 138" stroke="#fff" stroke-opacity=".3" stroke-width="5" fill="none" stroke-linecap="round"/>
</g>
<g class="part" data-p="med">
 <path d="M70 68L118 92L96 116Z" fill="url(#rm-m)"/><path d="M58 112L112 118L74 152Z" fill="url(#rm-m)"/><path d="M62 168L110 140L100 192Z" fill="url(#rm-m)"/><path d="M98 212L120 160L132 210Z" fill="url(#rm-m)"/>
 <path d="M76 74L110 94M80 82L104 102M64 118L106 120M66 128L100 124M70 164L104 146M76 172L104 156M104 206L120 166M112 206L124 168" stroke="#5a1f15" stroke-opacity=".5" stroke-width="1.3"/>
</g>
<g class="part" data-p="pelve">
 <path d="M118 92C128 96 132 108 140 112M112 118C124 120 130 126 140 126M110 140C122 138 130 136 140 138M120 160C126 152 132 146 142 146" stroke="url(#rm-p)" stroke-width="9" stroke-linecap="round" fill="none"/>
 <path d="M168 104C140 100 128 116 130 128C132 142 146 150 168 146Z" fill="url(#rm-p)"/>
 <path d="M150 112C142 116 140 124 142 132" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"/>
</g>
<path d="M150 98C178 86 206 88 230 92" stroke="#d9404a" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M152 150C180 158 206 156 232 152" stroke="#5a74e6" stroke-width="8" fill="none" stroke-linecap="round"/>
<g class="part" data-p="ureter"><path d="M164 140C190 158 196 214 188 296" stroke="url(#rm-p)" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M172 150C186 168 190 210 184 280" stroke="#fff" stroke-opacity=".45" stroke-width="2.5" fill="none"/></g>
<g class="part" data-p="nef">
 <rect x="222" y="8" width="94" height="150" rx="14" fill="#fff" fill-opacity=".9" stroke="#5b7cfa" stroke-width="1.5"/>
 <circle cx="248" cy="36" r="15" fill="none" stroke="#5b7cfa" stroke-width="2.5"/>
 <path d="M242 30q6-8 10 0t-8 6 10 6-8 2" stroke="#e5484d" stroke-width="2.2" fill="none"/>
 <path d="M236 26l-12-12M240 22l-8-14" stroke="#e5484d" stroke-width="2"/>
 <path d="M262 40c14 0 16 12 6 14s-12 12 2 14 14 10 4 14" stroke="#5b7cfa" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M274 82v52c0 12 14 12 14 0V80" stroke="#7d98ff" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M288 80c0-12 10-14 14-6s-4 14 4 16" stroke="#5b7cfa" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M306 90v62" stroke="#f0b84a" stroke-width="5" stroke-linecap="round"/>
</g>
</svg>`);

/* ---------------- NEURÔNIO ---------------- */
S("neuronio",`<svg viewBox="0 0 340 190" role="img" aria-label="Neurônio">
<defs>
 <radialGradient id="nr-c" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#d2c6ff"/><stop offset=".6" stop-color="#8f7bff"/><stop offset="1" stop-color="#5a45c9"/></radialGradient>
 <radialGradient id="nr-n" cx="40%" cy="35%"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#e6a91c"/></radialGradient>
 <linearGradient id="nr-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe1d4"/><stop offset=".5" stop-color="#ffb199"/><stop offset="1" stop-color="#e2846a"/></linearGradient>
</defs>
<g class="part" data-p="dend" stroke="#a98bff" stroke-linecap="round" fill="none">
 <path d="M56 80L24 50L8 44M24 50L18 26M40 70L30 20L22 8M30 20L44 6M52 104L20 128L6 130M20 128L14 152M60 110L46 160L36 176M46 160L60 178M44 92L10 92L2 82M10 92L4 104" stroke-width="5"/>
 <path d="M8 44l-6-6M18 26l-8-6M22 8l-8 0M44 6l6-4M6 130l-4 8M14 152l-8 6M36 176l-6 8M60 178l8 6" stroke-width="2.5"/>
</g>
<g class="part" data-p="corpo"><path d="M50 70C64 50 98 56 104 80C110 102 96 124 70 120C46 116 38 88 50 70Z" fill="url(#nr-c)"/><path d="M58 70C66 62 80 62 88 66" stroke="#fff" stroke-opacity=".45" stroke-width="4" fill="none" stroke-linecap="round"/><g fill="#5a45c9" opacity=".45"><circle cx="62" cy="104" r="2"/><circle cx="90" cy="102" r="2"/><circle cx="56" cy="88" r="1.6"/><circle cx="94" cy="78" r="1.6"/></g></g>
<g class="part" data-p="nuc"><circle cx="75" cy="88" r="13" fill="url(#nr-n)" stroke="#c98a10" stroke-width="1.2"/><circle cx="78" cy="85" r="4" fill="#b06d00"/></g>
<g class="part" data-p="axo"><path d="M102 86L116 90H300" stroke="#7d98ff" stroke-width="6" fill="none" stroke-linecap="round"/></g>
<g class="part" data-p="mie">
 <rect x="122" y="80" width="34" height="20" rx="10" fill="url(#nr-m)"/><rect x="162" y="80" width="34" height="20" rx="10" fill="url(#nr-m)"/><rect x="202" y="80" width="34" height="20" rx="10" fill="url(#nr-m)"/><rect x="242" y="80" width="34" height="20" rx="10" fill="url(#nr-m)"/>
 <path d="M128 84h22M168 84h22M208 84h22M248 84h22" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
</g>
<g class="part" data-p="term" stroke="#7d98ff" stroke-width="4" stroke-linecap="round" fill="none">
 <path d="M300 90L322 64M300 90L328 92M300 90L322 120M310 78L330 70M312 104L332 112"/>
 <g fill="#5fe0a6" stroke="#2c9e6e" stroke-width="1.5"><circle cx="324" cy="62" r="7"/><circle cx="330" cy="92" r="7"/><circle cx="323" cy="122" r="7"/></g>
 <g fill="#fff" stroke="none"><circle cx="322" cy="60" r="1.6"/><circle cx="326" cy="64" r="1.6"/><circle cx="329" cy="90" r="1.6"/><circle cx="332" cy="94" r="1.6"/><circle cx="321" cy="121" r="1.6"/><circle cx="325" cy="124" r="1.6"/></g>
</g>
<circle cx="116" cy="90" r="5" fill="#fff" pointer-events="none" style="filter:drop-shadow(0 0 4px #7fe3ff)"><animate attributeName="cx" values="116;159;199;239;279;300" keyTimes="0;.2;.4;.6;.8;1" dur="1.4s" repeatCount="indefinite"/></circle>
</svg>`);

/* ---------------- ÁGUA ---------------- */
S("agua",`<svg viewBox="0 0 280 230" role="img" aria-label="Molécula de água">
<defs>
 <radialGradient id="ag-o" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffd0d0"/><stop offset=".35" stop-color="#ff5d5d"/><stop offset="1" stop-color="#a5141b"/></radialGradient>
 <radialGradient id="ag-h" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e8ecf8"/><stop offset="1" stop-color="#9aa3bd"/></radialGradient>
 <linearGradient id="ag-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6e9f2"/><stop offset=".5" stop-color="#9aa3bd"/><stop offset="1" stop-color="#5f6780"/></linearGradient>
 <radialGradient id="ag-p" cx="50%" cy="80%"><stop offset="0" stop-color="#ffe680" stop-opacity=".9"/><stop offset="1" stop-color="#ffd84d" stop-opacity=".15"/></radialGradient>
</defs>
<g class="float">
 <g class="part" data-p="par"><path d="M124 92C100 58 104 30 120 30C134 30 138 60 132 92Z" fill="url(#ag-p)" stroke="#e6b800" stroke-width="1"/><path d="M148 92C142 60 146 30 160 30C176 30 180 58 156 92Z" fill="url(#ag-p)" stroke="#e6b800" stroke-width="1"/><g fill="#a67c00"><circle cx="118" cy="52" r="3.5"/><circle cx="124" cy="62" r="3.5"/><circle cx="162" cy="52" r="3.5"/><circle cx="156" cy="62" r="3.5"/></g></g>
 <g class="part" data-p="lig"><path d="M128 116L76 162L84 170L136 124Z" fill="url(#ag-l)"/><path d="M152 116L204 162L196 170L144 124Z" fill="url(#ag-l)"/></g>
 <circle class="part" data-p="o" cx="140" cy="112" r="38" fill="url(#ag-o)"/>
 <g class="part" data-p="h"><circle cx="72" cy="172" r="24" fill="url(#ag-h)"/><circle cx="208" cy="172" r="24" fill="url(#ag-h)"/></g>
 <path d="M104 152A46 46 0 0 0 176 152" stroke="#5b7cfa" stroke-width="2" fill="none" stroke-dasharray="4 3" pointer-events="none"/>
 <text x="140" y="178" text-anchor="middle" font-size="12" font-weight="700" fill="#5b7cfa" pointer-events="none">104,5°</text>
 <text x="140" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" pointer-events="none">δ−</text>
 <text x="72" y="210" text-anchor="middle" font-size="13" font-weight="800" fill="#5f6780" pointer-events="none">δ+</text><text x="208" y="210" text-anchor="middle" font-size="13" font-weight="800" fill="#5f6780" pointer-events="none">δ+</text>
</g>
</svg>`);

/* ---------------- CO2 ---------------- */
S("co2",`<svg viewBox="0 0 300 170" role="img" aria-label="Molécula de gás carbônico">
<defs>
 <radialGradient id="co-o" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffd0d0"/><stop offset=".35" stop-color="#ff5d5d"/><stop offset="1" stop-color="#a5141b"/></radialGradient>
 <radialGradient id="co-c" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#9aa0b8"/><stop offset=".4" stop-color="#3b3f52"/><stop offset="1" stop-color="#111318"/></radialGradient>
 <linearGradient id="co-l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6e9f2"/><stop offset=".5" stop-color="#9aa3bd"/><stop offset="1" stop-color="#5f6780"/></linearGradient>
</defs>
<g class="float">
 <g class="part" data-p="lig"><rect x="76" y="68" width="148" height="9" rx="4.5" fill="url(#co-l)"/><rect x="76" y="89" width="148" height="9" rx="4.5" fill="url(#co-l)"/></g>
 <g class="part" data-p="o"><circle cx="62" cy="83" r="36" fill="url(#co-o)"/><circle cx="238" cy="83" r="36" fill="url(#co-o)"/></g>
 <circle class="part" data-p="c" cx="150" cy="83" r="30" fill="url(#co-c)"/>
 <path d="M30 140H270" stroke="#5b7cfa" stroke-width="1.5" stroke-dasharray="5 4" pointer-events="none"/>
 <text x="150" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#5b7cfa" pointer-events="none">180° (linear)</text>
 <text x="150" y="88" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" pointer-events="none">C</text>
 <text x="62" y="89" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" pointer-events="none">O</text><text x="238" y="89" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" pointer-events="none">O</text>
</g>
</svg>`);

/* ---------------- BENZENO ---------------- */
S("benzeno",`<svg viewBox="0 0 280 250" role="img" aria-label="Benzeno">
<defs>
 <radialGradient id="bz-c" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#9aa0b8"/><stop offset=".4" stop-color="#3b3f52"/><stop offset="1" stop-color="#111318"/></radialGradient>
 <radialGradient id="bz-h" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#e8ecf8"/><stop offset="1" stop-color="#9aa3bd"/></radialGradient>
 <radialGradient id="bz-pi" cx="50%" cy="50%" r="50%"><stop offset=".55" stop-color="#5b7cfa" stop-opacity="0"/><stop offset=".75" stop-color="#5b7cfa" stop-opacity=".45"/><stop offset="1" stop-color="#5b7cfa" stop-opacity="0"/></radialGradient>
</defs>
<g class="spin">
 <circle class="part" data-p="pi" cx="140" cy="125" r="66" fill="url(#bz-pi)"/>
 <g class="part" data-p="anel" stroke="#6b7186" stroke-width="7" stroke-linecap="round" fill="none">
  <path d="M140 63L194 94L194 156L140 187L86 156L86 94Z"/>
  <path d="M146 76L184 98M184 150L146 172M96 150L96 100" stroke="#9aa3bd" stroke-width="4"/>
 </g>
 <g class="part" data-p="h"><g stroke="#9aa3bd" stroke-width="5"><path d="M140 63V33M194 94L220 79M194 156L220 171M140 187V217M86 156L60 171M86 94L60 79"/></g>
  <circle cx="140" cy="26" r="13" fill="url(#bz-h)"/><circle cx="226" cy="75" r="13" fill="url(#bz-h)"/><circle cx="226" cy="175" r="13" fill="url(#bz-h)"/><circle cx="140" cy="224" r="13" fill="url(#bz-h)"/><circle cx="54" cy="175" r="13" fill="url(#bz-h)"/><circle cx="54" cy="75" r="13" fill="url(#bz-h)"/></g>
 <g class="part" data-p="c"><circle cx="140" cy="63" r="15" fill="url(#bz-c)"/><circle cx="194" cy="94" r="15" fill="url(#bz-c)"/><circle cx="194" cy="156" r="15" fill="url(#bz-c)"/><circle cx="140" cy="187" r="15" fill="url(#bz-c)"/><circle cx="86" cy="156" r="15" fill="url(#bz-c)"/><circle cx="86" cy="94" r="15" fill="url(#bz-c)"/></g>
</g>
</svg>`);

/* ---------------- CÉLULA ---------------- */
S("celula",`<svg viewBox="0 0 320 270" role="img" aria-label="Célula animal">
<defs>
 <radialGradient id="cl-cy" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#fff6f0"/><stop offset=".8" stop-color="#ffe2d2"/><stop offset="1" stop-color="#f7c2a8"/></radialGradient>
 <radialGradient id="cl-n" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#d9ccff"/><stop offset=".7" stop-color="#9d86f0"/><stop offset="1" stop-color="#6a51c9"/></radialGradient>
 <radialGradient id="cl-mt" cx="40%" cy="35%"><stop offset="0" stop-color="#ffd0a0"/><stop offset="1" stop-color="#e07b2c"/></radialGradient>
 <radialGradient id="cl-ly" cx="40%" cy="35%"><stop offset="0" stop-color="#d4ffe6"/><stop offset="1" stop-color="#3fbf78"/></radialGradient>
</defs>
<g class="breath">
<g class="part" data-p="memb"><path d="M160 10C250 8 312 60 310 136C308 214 246 262 160 260C70 258 10 214 10 136C10 58 72 12 160 10Z" fill="url(#cl-cy)" stroke="#e58a6a" stroke-width="6"/><path d="M160 14C246 12 306 62 304 136C302 210 244 254 160 254C74 252 16 210 16 136C16 62 76 16 160 14Z" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.5" stroke-dasharray="2 3"/></g>
<g stroke="#e9b9a3" stroke-width="1" opacity=".6" pointer-events="none"><path d="M40 90L120 120M60 200L130 160M200 60L230 120M250 210L210 170"/></g>
<g class="part" data-p="re" fill="none" stroke="#5f8de0" stroke-width="5" stroke-linecap="round">
 <path d="M84 80C96 64 112 70 112 84S128 100 140 88"/><path d="M72 100C86 86 98 94 100 106S118 122 130 110"/><path d="M70 176C86 190 100 180 104 170S124 160 134 172"/><path d="M82 196C96 208 110 200 116 190S134 182 146 194"/>
 <g fill="#3a4a8a" stroke="none"><circle cx="90" cy="70" r="2"/><circle cx="104" cy="70" r="2"/><circle cx="118" cy="92" r="2"/><circle cx="80" cy="92" r="2"/><circle cx="94" cy="96" r="2"/><circle cx="78" cy="186" r="2"/><circle cx="96" cy="186" r="2"/><circle cx="116" cy="164" r="2"/><circle cx="90" cy="206" r="2"/><circle cx="128" cy="186" r="2"/></g>
</g>
<g class="part" data-p="nuc"><ellipse cx="150" cy="134" rx="52" ry="44" fill="url(#cl-n)" stroke="#5a41b8" stroke-width="3"/><g fill="#fff" opacity=".8"><circle cx="102" cy="126" r="2.2"/><circle cx="118" cy="98" r="2.2"/><circle cx="160" cy="91" r="2.2"/><circle cx="196" cy="116" r="2.2"/><circle cx="198" cy="150" r="2.2"/><circle cx="170" cy="176" r="2.2"/><circle cx="124" cy="172" r="2.2"/></g><path d="M118 126c10-10 18 6 28-2s16 8 26 0M122 150c12 6 22-8 34 0s16-6 26 2" stroke="#5a41b8" stroke-opacity=".5" stroke-width="2" fill="none"/></g>
<g class="part" data-p="nucl"><circle cx="158" cy="134" r="13" fill="#4a2fa6"/><circle cx="154" cy="130" r="4" fill="#fff" opacity=".35"/></g>
<g class="part" data-p="mito">
 <g transform="rotate(-20 248 96)"><ellipse cx="248" cy="96" rx="30" ry="15" fill="url(#cl-mt)" stroke="#b55a14" stroke-width="2"/><path d="M226 96c4-10 8 10 12 0s8 10 12 0 8 10 12 0 6 8 8 0" stroke="#b55a14" stroke-width="2" fill="none"/></g>
 <g transform="rotate(25 232 196)"><ellipse cx="232" cy="196" rx="26" ry="13" fill="url(#cl-mt)" stroke="#b55a14" stroke-width="2"/><path d="M212 196c4-9 7 9 11 0s7 9 11 0 7 9 11 0 5 7 7 0" stroke="#b55a14" stroke-width="2" fill="none"/></g>
 <g transform="rotate(10 64 140)"><ellipse cx="64" cy="140" rx="22" ry="11" fill="url(#cl-mt)" stroke="#b55a14" stroke-width="2"/><path d="M48 140c3-8 6 8 9 0s6 8 9 0 6 8 9 0" stroke="#b55a14" stroke-width="2" fill="none"/></g>
</g>
<g class="part" data-p="golgi" fill="none" stroke="#e5b80b" stroke-linecap="round">
 <path d="M226 132C240 140 262 140 276 132" stroke-width="6"/><path d="M228 144C242 152 262 152 274 144" stroke-width="6"/><path d="M232 156C244 162 260 162 270 156" stroke-width="5"/>
 <g fill="#f4d35e" stroke="none"><circle cx="280" cy="126" r="4"/><circle cx="284" cy="140" r="3.5"/><circle cx="278" cy="158" r="3.5"/></g>
</g>
<g class="part" data-p="liso"><circle cx="196" cy="226" r="11" fill="url(#cl-ly)" stroke="#2c9e6e" stroke-width="1.5"/><circle cx="110" cy="228" r="9" fill="url(#cl-ly)" stroke="#2c9e6e" stroke-width="1.5"/><g fill="#1f7a4e"><circle cx="193" cy="223" r="1.5"/><circle cx="199" cy="229" r="1.5"/><circle cx="108" cy="226" r="1.3"/><circle cx="112" cy="231" r="1.3"/></g></g>
<g class="part" data-p="ribo" fill="#3a4a8a"><circle cx="208" cy="60" r="3"/><circle cx="218" cy="66" r="3"/><circle cx="60" cy="110" r="3"/><circle cx="266" cy="180" r="3"/><circle cx="150" cy="222" r="3"/><circle cx="160" cy="230" r="3"/><circle cx="50" cy="176" r="3"/><circle cx="140" cy="40" r="3"/></g>
<g pointer-events="none"><rect x="178" y="60" width="5" height="14" rx="2" fill="#8a7fb8" transform="rotate(30 180 67)"/><rect x="186" y="62" width="5" height="14" rx="2" fill="#8a7fb8" transform="rotate(-50 188 69)"/></g>
</g>
</svg>`);
})();
