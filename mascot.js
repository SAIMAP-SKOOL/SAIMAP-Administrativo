// SAIMAP Administrativo · la mascota: Folio, un lince ibérico.
// «Vista de lince» para encontrar el artículo que toca. Lleva su expediente bajo el brazo, con la § en la portada,
// y un lápiz detrás de la oreja. folio(mood): 'happy' | 'wow' | 'sad' | 'calm' | 'wink'
// folio(mood, true) dibuja solo la cabeza, para los avisos pequeños.
(function (g) {
  let uid = 0;
  function folio(mood, cabeza) {
    const id = 'fo' + (++uid), k = '#2E1B1F', cream = '#FFF4E2', spot = '#6B3A1E';
    const wow = mood === 'wow', sad = mood === 'sad', calm = mood === 'calm', wink = mood === 'wink';
    const mir = (s, x) => s < 0 ? x : `<g transform="translate(120 0) scale(-1 1)">${x}</g>`;
    // orejas puntiagudas con pincel negro; con pena caen hacia los lados
    const earShape = `<path d="M34 11C33 6 33 3 35 -1C37 3 39 7 39 12z" fill="${k}" stroke="${k}" stroke-width="1.4" stroke-linejoin="round"/>
      <path d="M34 42C30 30 31 18 36 9C44 13 52 21 56 31z" fill="url(#${id}f)" stroke="${k}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M38 34C36 27 36 21 38 16C43 19 47 24 49 30z" fill="#F2A98F"/><path d="M38 16C37 13 36.5 11 36 9C39 10.6 41.5 12.4 44 14.500C42 14.4 40 14.8 38 16z" fill="${k}"/>`;
    const ear = s => `<g class="oreja ${s < 0 ? 'l' : 'r'}">${mir(s, `<g transform="${sad ? 'rotate(-30 42 36) translate(-1 5)' : wow ? 'translate(0 -2)' : ''}">${earShape}</g>`)}</g>`;
    // patillas: lo que más distingue a un lince de un gato
    const ruff = s => mir(s, `<path d="M36 48C30 54 27 62 28 70L33.5 67L34 76L40 70L43 77L50 68z" fill="${cream}" stroke="${k}" stroke-width="2.2" stroke-linejoin="round"/><path d="M33.5 58C32.4 61 32 63.5 32.2 65.500M39.5 62C39 64.5 39 66.5 39.6 68.5" fill="none" stroke="${k}" stroke-width="2" stroke-linecap="round"/>`);
    const eye = s => {
      const x = 60 + s * 11, y = 47;
      if (calm || (wink && s > 0)) return `<path d="M${x - 5.5} ${y}q5.5 5 11 0" fill="none" stroke="${k}" stroke-width="2.6" stroke-linecap="round"/>`;
      const r = wow ? 7 : 6, cy = y + (sad ? 1 : 0);
      return `<ellipse cx="${x}" cy="${cy}" rx="${r - .4}" ry="${r + .6}" fill="#F3C64B" stroke="${k}" stroke-width="2.2"/>
        <ellipse cx="${x - s * .6}" cy="${cy + .4}" rx="${wow ? 3 : 3.7}" ry="${wow ? 3.6 : 4.8}" fill="${k}"/><circle cx="${x - s * .6 + 1.5}" cy="${cy - 1.8}" r="1.7" fill="#fff"/>` +
        (sad ? `<path d="M${x - 5.5} ${s > 0 ? 35.5 : 38.5}L${x + 5.5} ${s > 0 ? 38.5 : 35.5}" stroke="${k}" stroke-width="2.2" stroke-linecap="round"/>` : '');
    };
    const nose = `<path d="M56 56.500q4-1.8 8 0q-1 3.7-4 4.300q-3-.6-4-4.300z" fill="#D9735B" stroke="${k}" stroke-width="1.6" stroke-linejoin="round"/>`;
    const mouth = wow ? `<path d="M55 63.500q5-2 10 0q0 8-5 8t-5-8z" fill="${k}"/><path d="M56.8 68.500q3.2-2.2 6.4 0q-1 2.4-3.2 2.400t-3.2-2.400z" fill="#F08A73"/>`
      : sad ? `<path d="M55 67.500q5-4.5 10 0" fill="none" stroke="${k}" stroke-width="2.2" stroke-linecap="round"/>`
        : calm ? `<path d="M60 61v2M53.5 62.500q3 3.6 6.5 .5q3.5 3.1 6.5-.5" fill="none" stroke="${k}" stroke-width="2" stroke-linecap="round"/>`
          : `<path d="M53.5 62.800q6.5 2 13 0q-1.2 7-6.5 7t-6.5-7z" fill="${k}" stroke="${k}" stroke-width="1.4" stroke-linejoin="round"/><path d="M56.5 67.500q3.5-2 7 0q-1.2 1.9-3.5 1.900t-3.5-1.900z" fill="#F08A73"/>`;
    const paw = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6.2" ry="5.6" fill="${cream}" stroke="${k}" stroke-width="2.2"/><path d="M${x - 1.9} ${y - 4.5}v2.800M${x + 1.9} ${y - 4.5}v2.8" stroke="${k}" stroke-width="1.4" stroke-linecap="round"/>`;
    // brazo libre: saluda, se levanta de sorpresa o cuelga
    const [ax, ay] = wow ? [97, 62] : sad ? [83, 106] : calm ? [75, 96] : [97, 74];
    const sleeve = `M76 84Q${wow ? 92 : sad ? 86 : calm ? 86 : 93} ${wow ? 84 : sad ? 94 : calm ? 92 : 90} ${ax} ${ay}`;
    const arm = `<g class="brazo"><path d="${sleeve}" fill="none" stroke="${k}" stroke-width="12.5" stroke-linecap="round"/><path d="${sleeve}" fill="none" stroke="#DE9150" stroke-width="8.2" stroke-linecap="round"/>${paw(ax, ay)}</g>`;
    const folder = `<g transform="rotate(-9 42 95)"><path d="M26 82.500h10l3 3.500h19a2 2 0 0 1 2 2v19a2 2 0 0 1-2 2H26a2 2 0 0 1-2-2v-22.500a2 2 0 0 1 2-2z" fill="#7A3558" stroke="${k}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M28 86.500h28v5H28z" fill="#fff" stroke="${k}" stroke-width="1.2"/><path d="M24 90.500h36v16.500a2 2 0 0 1-2 2H26a2 2 0 0 1-2-2z" fill="#9A4A74" stroke="${k}" stroke-width="2.2" stroke-linejoin="round"/>
      <text x="42" y="105" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="15" fill="#FFE3A6">§</text></g>`;
    const spots = `<g fill="${spot}"><path d="M60 28c1.7 2.6 1.7 5.6 0 8c-1.7-2.4-1.7-5.4 0-8zM52.5 30.500c2 2 2.6 4.4 1.7 7c-2.1-1.7-2.8-4.3-1.7-7zM67.5 30.500c-2 2-2.6 4.4-1.7 7c2.1-1.7 2.8-4.3 1.7-7z"/><ellipse cx="40.5" cy="41" rx="1.8" ry="2.3" transform="rotate(28 40.5 41)"/><ellipse cx="79.5" cy="41" rx="1.8" ry="2.3" transform="rotate(-28 79.5 41)"/></g>`;
    const star = (x, y, r) => `<path d="M${x} ${y - r}l${r * .3} ${r * .7}l${r * .7} ${r * .3}l${-r * .7} ${r * .3}l${-r * .3} ${r * .7}l${-r * .3} ${-r * .7}l${-r * .7} ${-r * .3}l${r * .7} ${-r * .3}z" fill="#F0B429"/>`;
    return `<svg class="folio m-${mood || 'happy'}" viewBox="${cabeza ? '20 -3 80 82' : '0 -4 120 128'}" aria-hidden="true"><defs>
      <linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0AE68"/><stop offset="1" stop-color="#D98845"/></linearGradient></defs>
      ${cabeza ? '' : `<ellipse cx="60" cy="120" rx="31" ry="3.4" fill="#2E1B1F" opacity=".14"/>
      ${wow ? star(13, 24, 7) + star(108, 34, 6) + star(20, 48, 4) : ''}
      <g class="cola"><path d="M80 111C91 113 99 107 98 97" fill="none" stroke="${k}" stroke-width="13" stroke-linecap="round"/><path d="M80 111C91 113 98.5 107 98 100" fill="none" stroke="#DE9150" stroke-width="8.6" stroke-linecap="round"/><path d="M98.2 101L98 97" fill="none" stroke="${k}" stroke-width="10" stroke-linecap="round"/></g>
      <path d="M60 68C46 68 38 82 37 98C36.4 109 40 118 48 118H72C80 118 83.6 109 83 98C82 82 74 68 60 68z" fill="url(#${id}f)" stroke="${k}" stroke-width="2.2"/>
      <path d="M60 76C53 77 50 88 50 99C50 109 54 116.8 60 116.800C66 116.8 70 109 70 99C70 88 67 77 60 76z" fill="${cream}"/>
      <g fill="${spot}"><ellipse cx="76" cy="98" rx="1.9" ry="2.6"/><ellipse cx="77.5" cy="106" rx="1.7" ry="2.3"/><ellipse cx="73.5" cy="90" rx="1.6" ry="2.2"/></g>
      ${[49, 71].map(x => `<ellipse cx="${x}" cy="116" rx="8.5" ry="4.8" fill="${cream}" stroke="${k}" stroke-width="2.2"/><path d="M${x - 2.5} 113.500v2.600M${x + 2.5} 113.500v2.6" stroke="${k}" stroke-width="1.4" stroke-linecap="round"/>`).join('')}
      ${folder}
      <path d="M43.5 82C35 84 28 90 27.5 97" fill="none" stroke="${k}" stroke-width="12.5" stroke-linecap="round"/><path d="M43.5 82C35 84 28 90 27.5 97" fill="none" stroke="#DE9150" stroke-width="8.2" stroke-linecap="round"/>${paw(30, 100)}
      ${arm}`}
      <g class="cabeza">
        ${ear(-1)}${ear(1)}${ruff(-1)}${ruff(1)}
        <path d="M60 25C44 25 33 34 33 48C33 61 44 73 60 73C76 73 87 61 87 48C87 34 76 25 60 25z" fill="url(#${id}f)" stroke="${k}" stroke-width="2.2"/>
        ${spots}
        <path d="M60 52C55 52 52 54.5 49.5 57C46.5 60 46 65 49 68.200C52 71 56 71.8 60 71.800C64 71.8 68 71 71 68.200C74 65 73.5 60 70.5 57C68 54.5 65 52 60 52z" fill="${cream}"/>
        <path d="M43 40.500q5.5-3.5 10-1M77 40.500q-5.5-3.5-10-1" fill="none" stroke="${cream}" stroke-width="2.6" stroke-linecap="round"/>
        ${eye(-1)}${eye(1)}
        <ellipse cx="42" cy="58.5" rx="3.8" ry="2.4" fill="#E8664A" opacity=".45"/><ellipse cx="78" cy="58.5" rx="3.8" ry="2.4" fill="#E8664A" opacity=".45"/>
        ${mouth}${nose}
        ${sad ? `<path d="M80 54q3 4.8 0 6.600q-3-1.8 0-6.600z" fill="#8CCBE6" stroke="${k}" stroke-width=".8"/>` : ''}
        <g transform="rotate(24 84 28)"><path d="M81 11h6.500v25l-3.25 6l-3.25-6z" fill="#F0B429" stroke="${k}" stroke-width="1.8" stroke-linejoin="round"/><path d="M81 11h6.500v4.500H81z" fill="#D9735B" stroke="${k}" stroke-width="1.8"/></g>
      </g>
    </svg>`;
  }
  g.folio = folio;
})(typeof window !== 'undefined' ? window : globalThis);
