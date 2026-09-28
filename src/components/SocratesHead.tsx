import React from 'react';

const N = '#1B2F4A', SKIN = '#F8CFA5', HAIR = '#EEF1F7';

const blob = (cs: number[][], fill: string, o = 5) =>
  cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r + o}" fill="${N}"/>`).join('') +
  cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join('');

interface SocratesHeadProps {
  size?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

export const SocratesHead: React.FC<SocratesHeadProps> = ({
  size = 44,
  className = '',
  style = {},
}) => {
  // Corona de laurel
  let laurel = '';
  [[198, 246], [294, 342]].forEach(([a0, a1], side) => {
    for (let a = a0; a <= a1; a += 12) {
      const r = (a * Math.PI) / 180,
        x = (200 + Math.cos(r) * 86).toFixed(1),
        y = (182 + Math.sin(r) * 86).toFixed(1);
      laurel += `<ellipse cx="${x}" cy="${y}" rx="12" ry="6.5" transform="rotate(${
        a + (side ? 60 : 120)
      } ${x} ${y})" fill="#74B86A" stroke="${N}" stroke-width="3.5"/>`;
    }
  });

  const curls = [
    [132, 140, 20],
    [116, 168, 24],
    [106, 198, 26],
    [114, 230, 24],
    [268, 140, 20],
    [284, 168, 24],
    [294, 198, 26],
    [286, 230, 24],
  ];

  const beard = [
    [132, 222, 18],
    [268, 222, 18],
    [150, 246, 30],
    [250, 246, 30],
    [172, 272, 32],
    [228, 272, 32],
    [200, 284, 36],
    [178, 302, 22],
    [222, 302, 22],
    [200, 312, 24],
  ];

  const mustache = [
    [184, 240, 12],
    [216, 240, 12],
    [172, 242, 8],
    [228, 242, 8],
  ];

  const svgInner = `
    <!-- Rizos de pelo traseros -->
    <g>${blob(curls, HAIR)}</g>
    <!-- Cabeza y rostro -->
    <g>
      <circle cx="200" cy="185" r="88" fill="${SKIN}" stroke="${N}" stroke-width="5"/>
      <path d="M176 118 Q200 110 224 118 M184 130 Q200 125 216 130" stroke="#E3A57E" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      ${laurel}
      <ellipse cx="148" cy="206" rx="14" ry="8" fill="#F49488" opacity=".55"/>
      <ellipse cx="252" cy="206" rx="14" ry="8" fill="#F49488" opacity=".55"/>
      <!-- Ojos -->
      <g>
        <ellipse cx="166" cy="180" rx="17" ry="20" fill="#fff" stroke="${N}" stroke-width="4.5"/>
        <ellipse cx="234" cy="180" rx="17" ry="20" fill="#fff" stroke="${N}" stroke-width="4.5"/>
        <!-- Pupilas y brillos -->
        <circle cx="168" cy="182" r="10" fill="${N}"/>
        <circle cx="171.5" cy="178" r="3.6" fill="#fff"/>
        <circle cx="232" cy="182" r="10" fill="${N}"/>
        <circle cx="235.5" cy="178" r="3.6" fill="#fff"/>
      </g>
      <!-- Cejas -->
      <path d="M150 152 Q166 142 182 150" stroke="#9AA2B6" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M218 150 Q234 142 250 152" stroke="#9AA2B6" stroke-width="8" fill="none" stroke-linecap="round"/>
      <!-- Barba -->
      <g>${blob(beard, HAIR)}</g>
      <!-- Nariz -->
      <ellipse cx="200" cy="220" rx="13" ry="11" fill="#EDA77C" stroke="${N}" stroke-width="4"/>
      <!-- Sonrisa -->
      <path d="M186 252 Q200 266 214 252" stroke="${N}" stroke-width="5" fill="none" stroke-linecap="round"/>
      <!-- Bigote -->
      <g>${blob(mustache, HAIR, 4)}</g>
    </g>
  `;

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${className}`}
      style={{
        width: size,
        height: size,
        ...style,
      }}
      title="Sócrates el Filósofo"
    >
      <svg
        viewBox="75 90 250 255"
        width="100%"
        height="100%"
        style={{ display: 'block', overflow: 'visible' }}
        dangerouslySetInnerHTML={{ __html: svgInner }}
      />
    </div>
  );
};

export default SocratesHead;
