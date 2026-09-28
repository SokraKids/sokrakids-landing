// Mascota Sócrates · SocraKids
// Núcleo sin dependencias: dibuja el SVG y lo anima con requestAnimationFrame.

const N = '#1B2F4A', SKIN = '#F8CFA5', HAIR = '#EEF1F7', CREAM = '#FFFDF8', OR = '#F5842C', BL = '#1F5B94';
const FONT = "'Quicksand','Baloo 2','Nunito',system-ui,sans-serif";
export const STATES = ['idle', 'think', 'talk', 'happy'];

const blob = (cs, fill, o = 5) =>
    cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + o}" fill="${N}"/>`).join('') +
    cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');
const cap = (x1, y1, x2, y2, w, c) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const star = (x, y, r, i) => {
    let p = '';
    for (let k = 0; k < 10; k++) {
        const a = -Math.PI / 2 + (k * Math.PI) / 5, rr = k % 2 ? r * 0.45 : r;
        p += (k ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr).toFixed(1);
    }
    return `<path data-star="${i}" data-x="${x}" data-y="${y}" d="${p}Z" fill="#FFC93C" stroke="${N}" stroke-width="4" stroke-linejoin="round"/>`;
};

function markup(uid) {
    let laurel = '';
    [[198, 246], [294, 342]].forEach(([a0, a1], side) => {
        for (let a = a0; a <= a1; a += 12) {
            const r = (a * Math.PI) / 180, x = (200 + Math.cos(r) * 86).toFixed(1), y = (182 + Math.sin(r) * 86).toFixed(1);
            laurel += `<ellipse cx="${x}" cy="${y}" rx="12" ry="6.5" transform="rotate(${a + (side ? 60 : 120)} ${x} ${y})" fill="#74B86A" stroke="${N}" stroke-width="3.5"/>`;
        }
    });
    const curls = [[132, 140, 20], [116, 168, 24], [106, 198, 26], [114, 230, 24], [268, 140, 20], [284, 168, 24], [294, 198, 26], [286, 230, 24]];
    const beard = [[132, 222, 18], [268, 222, 18], [150, 246, 30], [250, 246, 30], [172, 272, 32], [228, 272, 32], [200, 284, 36], [178, 302, 22], [222, 302, 22], [200, 312, 24]];
    const body = 'M118 436 C112 374 128 322 170 304 Q200 296 230 304 C272 322 288 374 282 436 Q200 450 118 436 Z';
    const clip = `socr-body-${uid}`;
    return `<svg viewBox="0 0 440 470" width="100%" height="100%" role="img" aria-label="Sócrates" style="display:block;overflow:visible">
<defs><clipPath id="${clip}"><path d="${body}"/></clipPath></defs>
<ellipse data-p="shadow" cx="200" cy="448" rx="92" ry="11" fill="rgba(27,47,74,.16)"/>
<g data-p="char">
 <g data-p="hb">${blob(curls, HAIR)}</g>
 <g data-p="torso">
  <ellipse cx="168" cy="440" rx="24" ry="11" fill="#9A6A45" stroke="${N}" stroke-width="5"/>
  <ellipse cx="232" cy="440" rx="24" ry="11" fill="#9A6A45" stroke="${N}" stroke-width="5"/>
  <path d="${body}" fill="${CREAM}"/>
  <g clip-path="url(#${clip})">
   <path d="M150 290 L196 290 L300 430 L254 452 Z" fill="${OR}"/>
   <rect x="100" y="412" width="200" height="40" fill="${BL}"/>
   <g fill="${CREAM}">${[120, 146, 172, 198, 224, 250, 276].map(x => `<rect x="${x}" y="420" width="12" height="12" rx="2"/>`).join('')}</g>
   <path d="M150 340 Q146 380 150 410 M250 345 Q256 380 252 410" stroke="#DAD5E6" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
  <path d="${body}" fill="none" stroke="${N}" stroke-width="5" stroke-linejoin="round"/>
  <g transform="rotate(-9 122 382)">
   <rect x="76" y="346" width="92" height="66" rx="9" fill="#A8703F" stroke="${N}" stroke-width="5"/>
   <rect x="85" y="355" width="74" height="48" rx="5" fill="#2F5750"/>
   <text data-p="slate" x="117" y="385" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="16" fill="#F6F3E8"></text>
  </g>
  ${cap(162, 318, 168, 378, 36, N)}${cap(162, 318, 168, 378, 26, CREAM)}
  <circle cx="173" cy="394" r="16" fill="${SKIN}" stroke="${N}" stroke-width="5"/>
 </g>
 <g data-p="head">
  <circle cx="200" cy="185" r="88" fill="${SKIN}" stroke="${N}" stroke-width="5"/>
  <path d="M176 118 Q200 110 224 118 M184 130 Q200 125 216 130" stroke="#E3A57E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  ${laurel}
  <ellipse cx="148" cy="206" rx="14" ry="8" fill="#F49488" opacity=".55"/>
  <ellipse cx="252" cy="206" rx="14" ry="8" fill="#F49488" opacity=".55"/>
  <g data-p="eyes">
   <g data-p="eyeL"><ellipse cx="166" cy="180" rx="17" ry="20" fill="#fff" stroke="${N}" stroke-width="4.5"/></g>
   <g data-p="eyeR"><ellipse cx="234" cy="180" rx="17" ry="20" fill="#fff" stroke="${N}" stroke-width="4.5"/></g>
   <g data-p="pup"><circle cx="168" cy="182" r="10" fill="${N}"/><circle cx="171.5" cy="178" r="3.6" fill="#fff"/>
    <circle cx="232" cy="182" r="10" fill="${N}"/><circle cx="235.5" cy="178" r="3.6" fill="#fff"/></g>
  </g>
  <g data-p="heyes" opacity="0" stroke="${N}" stroke-width="6" fill="none" stroke-linecap="round"><path d="M151 186 Q166 166 181 186"/><path d="M219 186 Q234 166 249 186"/></g>
  <path data-p="browL" d="M150 152 Q166 142 182 150" stroke="#9AA2B6" stroke-width="8" fill="none" stroke-linecap="round"/>
  <path data-p="browR" d="M218 150 Q234 142 250 152" stroke="#9AA2B6" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g>${blob(beard, HAIR)}</g>
  <ellipse cx="200" cy="220" rx="13" ry="11" fill="#EDA77C" stroke="${N}" stroke-width="4"/>
  <path data-p="m-idle" d="M186 252 Q200 266 214 252" stroke="${N}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path data-p="m-think" d="M190 258 Q195 254 200 258 T210 258" stroke="${N}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0"/>
  <g data-p="m-talk" opacity="0"><ellipse cx="200" cy="258" rx="11" ry="10" fill="#6B2536" stroke="${N}" stroke-width="4"/><ellipse cx="200" cy="263" rx="6" ry="3.5" fill="#F07A8A"/></g>
  <g data-p="m-happy" opacity="0"><path d="M182 250 Q200 280 218 250 Z" fill="#6B2536" stroke="${N}" stroke-width="4.5" stroke-linejoin="round"/><path d="M191 264 Q200 270 209 264 Q200 259 191 264Z" fill="#F07A8A"/></g>
  <g>${blob([[184, 240, 12], [216, 240, 12], [172, 242, 8], [228, 242, 8]], HAIR, 4)}</g>
 </g>
 <g data-p="armO"><line x1="238" y1="318" x2="252" y2="356" stroke="${N}" stroke-width="36" stroke-linecap="round"/><g data-p="foreO">${cap(252, 356, 266, 392, 36, N)}</g></g>
 <g data-p="armF"><line x1="238" y1="318" x2="252" y2="356" stroke="${CREAM}" stroke-width="26" stroke-linecap="round"/><g data-p="foreF">${cap(252, 356, 266, 392, 26, CREAM)}
   <circle cx="268" cy="398" r="16" fill="${SKIN}" stroke="${N}" stroke-width="5"/><circle cx="258" cy="392" r="6" fill="${SKIN}" stroke="${N}" stroke-width="4"/></g></g>
</g>
<g data-p="thought" opacity="0">
 <circle cx="300" cy="118" r="6" fill="#fff" stroke="${N}" stroke-width="4"/>
 <circle cx="318" cy="96" r="10" fill="#fff" stroke="${N}" stroke-width="4"/>
 ${blob([[350, 58, 26], [382, 44, 30], [414, 60, 22], [394, 78, 24], [358, 80, 20]], '#fff', 4)}
 <text x="382" y="78" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="44" fill="${OR}">?</text>
 <text x="352" y="70" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="18" fill="${BL}">+</text>
 <text x="412" y="70" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="18" fill="${BL}">×</text>
</g>
<g data-p="speech" opacity="0">
 <path d="M312 22 H424 Q436 22 436 34 V86 Q436 98 424 98 H334 L306 122 L314 98 H312 Q300 98 300 86 V34 Q300 22 312 22 Z" fill="#fff" stroke="${N}" stroke-width="4.5" stroke-linejoin="round"/>
 <text text-anchor="middle" font-family="${FONT}" font-weight="800" fill="${N}"><tspan data-p="sp1" x="368" y="54" font-size="19"></tspan><tspan data-p="sp2" x="368" y="82" font-size="24" fill="${OR}"></tspan></text>
</g>
<g data-p="stars" opacity="0">${star(92, 92, 18, 0)}${star(318, 150, 14, 1)}${star(70, 290, 13, 2)}${star(340, 300, 16, 3)}${star(128, 40, 11, 4)}</g>
</svg>`;
}

// Pose de destino de cada estado: hombro, codo, inclinación de cabeza, mirada y cejas.
const POSE = {
    idle: { s: 4, e: -6, tilt: 0, px: 0, py: 0, bl: 0, br: 0 },
    think: { s: 109, e: 113, tilt: -7, px: 6, py: -7, bl: 3, br: -9 },
    talk: { s: -39, e: -93, tilt: 3, px: -2, py: 1, bl: -4, br: -4 },
    happy: { s: -111, e: -41, tilt: 0, px: 0, py: -2, bl: -7, br: -7 },
};

let counter = 0;

/**
 * Monta la mascota dentro de `container`.
 * @param {HTMLElement} container
 * @param {{state?:'idle'|'think'|'talk'|'happy', bubble?:[string,string], slate?:string, paused?:boolean, showBubble?:boolean, showThought?:boolean}} opts
 * @returns {{update(opts):void, destroy():void}}
 */
export function createSocrates(container, opts = {}) {
    container.innerHTML = markup(++counter);
    const q = (p) => container.querySelector(`[data-p="${p}"]`);
    const el = {};
    ['char', 'shadow', 'head', 'hb', 'torso', 'armO', 'armF', 'foreO', 'foreF', 'eyeL', 'eyeR', 'pup', 'eyes', 'heyes',
        'browL', 'browR', 'thought', 'speech', 'stars', 'slate', 'sp1', 'sp2'].forEach((p) => (el[p] = q(p)));
    const mouth = Object.fromEntries(STATES.map((s) => [s, q('m-' + s)]));
    const stars = [...container.querySelectorAll('[data-star]')];
    const set = (node, attr, v) => node.setAttribute(attr, v);
    const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const A = reduce ? 0.3 : 1;

    let state = 'idle', paused = false, showBubble = opts.showBubble !== false, showThought = opts.showThought !== false;
    const cur = { ...POSE.idle };
    const w = { idle: 1, think: 0, talk: 0, happy: 0 };
    let t = 0, last = performance.now(), blinkAt = 1.5, raf = 0;

    function update(o = {}) {
        if (o.state && POSE[o.state]) state = o.state;
        if (o.slate !== undefined) {
            el.slate.textContent = o.slate;
            el.slate.setAttribute('font-size', o.slate.length > 7 ? 13 : 16); // que quepa en la pizarra
        }
        if (o.bubble) { 
            el.sp1.textContent = o.bubble[0] ?? ''; 
            el.sp2.textContent = o.bubble[1] ?? ''; 
        }
        if (o.showBubble !== undefined) showBubble = !!o.showBubble;
        if (o.showThought !== undefined) showThought = !!o.showThought;
        if (o.paused !== undefined) paused = o.paused;
    }
    update({ slate: '1 2 3', bubble: ['¿Cuánto es', '3 + 4?'], ...opts });

    function frame(now) {
        raf = requestAnimationFrame(frame);
        const dt = Math.min((now - last) / 1000, 0.05); last = now;
        if (paused) return;
        t += dt;
        const k = 1 - Math.exp(-dt * 7);
        for (const p in cur) cur[p] += (POSE[state][p] - cur[p]) * k;
        for (const s of STATES) w[s] += ((s === state ? 1 : 0) - w[s]) * Math.min(1, dt * 9);

        const b = Math.sin(t * 2.2) * A;
        const s = cur.s + Math.sin(t * 1.6) * 3 * w.idle * A;
        const e = cur.e + (Math.sin(t * 3.2) * 7 * w.think + Math.sin(t * 4.5) * 10 * w.talk + Math.sin(t * 12) * 20 * w.happy) * A;
        const jump = reduce ? 0 : -Math.abs(Math.sin(t * 6)) * 16 * w.happy;
        const tilt = cur.tilt + b * 0.6 + Math.sin(t * 1.2) * 2 * w.think * A;

        set(el.char, 'transform', `translate(0 ${jump.toFixed(2)})`);
        set(el.shadow, 'transform', `translate(200 448) scale(${(1 + jump / 90).toFixed(3)} 1) translate(-200 -448)`);
        const ht = `rotate(${tilt.toFixed(2)} 200 300) translate(0 ${(b * 1.6).toFixed(2)})`;
        set(el.head, 'transform', ht); set(el.hb, 'transform', ht);
        set(el.torso, 'transform', `translate(200 440) scale(${(1 + b * 0.008).toFixed(4)} ${(1 + b * 0.014).toFixed(4)}) translate(-200 -440)`);
        const sa = `translate(0 ${(-b * 1.2).toFixed(2)}) rotate(${s.toFixed(2)} 238 318)`, fa = `rotate(${e.toFixed(2)} 252 356)`;
        set(el.armO, 'transform', sa); set(el.armF, 'transform', sa); set(el.foreO, 'transform', fa); set(el.foreF, 'transform', fa);

        if (t > blinkAt + 0.16) blinkAt = t + 2 + Math.random() * 3;
        const bp = t > blinkAt ? Math.max(0.08, Math.abs((t - blinkAt) / 0.08 - 1)) : 1;
        set(el.eyeL, 'transform', `translate(166 180) scale(1 ${bp.toFixed(3)}) translate(-166 -180)`);
        set(el.eyeR, 'transform', `translate(234 180) scale(1 ${bp.toFixed(3)}) translate(-234 -180)`);
        set(el.pup, 'transform', `translate(${cur.px.toFixed(2)} ${cur.py.toFixed(2)}) translate(200 180) scale(1 ${bp.toFixed(3)}) translate(-200 -180)`);
        set(el.eyes, 'opacity', (1 - w.happy).toFixed(3)); set(el.heyes, 'opacity', w.happy.toFixed(3));
        set(el.browL, 'transform', `translate(0 ${cur.bl.toFixed(2)})`); set(el.browR, 'transform', `translate(0 ${cur.br.toFixed(2)})`);
        for (const m of STATES) set(mouth[m], 'opacity', w[m].toFixed(3));
        const open = reduce ? 0.6 : 0.3 + 0.7 * Math.abs(Math.sin(t * 11)) * (0.65 + 0.35 * Math.sin(t * 3.7));
        set(mouth.talk, 'transform', `translate(200 252) scale(1 ${open.toFixed(3)}) translate(-200 -252)`);

        set(el.thought, 'opacity', (showThought ? w.think : 0).toFixed(3));
        set(el.thought, 'transform', `translate(0 ${(Math.sin(t * 2) * 3 * A).toFixed(2)})`);
        const sp = showBubble ? Math.max(w.talk, w.happy) : 0;
        set(el.speech, 'opacity', sp.toFixed(3));
        set(el.speech, 'transform', `translate(306 122) scale(${(0.85 + 0.15 * sp).toFixed(3)}) translate(-306 -122)`);
        set(el.stars, 'opacity', w.happy.toFixed(3));
        for (const st of stars) {
            const x = +st.dataset.x, y = +st.dataset.y, i = +st.dataset.star, sc = 0.75 + 0.35 * Math.sin(t * 7 + i * 1.7) * A;
            set(st, 'transform', `translate(${x} ${y}) rotate(${(t * 40 * A + i * 30) % 360}) scale(${sc.toFixed(3)}) translate(${-x} ${-y})`);
        }
    }
    raf = requestAnimationFrame(frame);

    return {
        update,
        destroy() { cancelAnimationFrame(raf); container.innerHTML = ''; },
    };
}
