// Las ocho criaturas. Todas miran a la derecha dentro de un lienzo de 240 × 180.
// `luces` son los puntos que brillan en la oscuridad: [x, y, radio].
export const CRIATURAS = [
  {
    id: 'linterna', nombre: 'Pez linterna', latin: 'Myctophum punctatum', d: 750, x: .60, reaccion: 'enciende',
    nota: 'Contesta al foco encendiendo la hilera de luces del vientre.',
    luces: [[74, 114, 13], [94, 121, 13], [114, 125, 13], [134, 125, 13], [154, 121, 13], [173, 113, 13], [190, 82, 10]],
    svg: `<path class="aleteo" style="transform-origin:100% 50%" d="M50 92 L8 58 C18 82 18 102 8 128Z" fill="#7fb0be"/>
      <path d="M100 56 L122 26 L146 52Z M108 126 L118 150 L138 126Z" fill="#6b9bab"/>
      <path d="M38 92 C80 42 158 38 206 78 C216 88 216 96 206 104 C160 142 84 140 38 92Z" fill="url(#g-plata)"/>
      <path d="M60 90 C100 84 140 84 166 90" stroke="#2f5c70" stroke-width="2" fill="none"/>
      <path d="M168 58 C158 76 158 106 168 124" stroke="#2f5c70" stroke-width="2.5" fill="none"/>
      <circle cx="188" cy="82" r="14" fill="#e9f6f2"/><circle cx="190" cy="82" r="9" fill="#07202b"/><circle cx="193" cy="79" r="3" fill="#fff"/>
      <path d="M212 97 C202 102 194 104 184 104" stroke="#07202b" stroke-width="2.5" fill="none"/>
      <path class="aleteo" style="transform-origin:100% 0" d="M158 98 L126 112 L150 114Z" fill="#7fb0be"/>
      <g class="fotoforo"><circle cx="74" cy="114" r="3.6"/><circle cx="94" cy="121" r="4"/><circle cx="114" cy="125" r="4"/><circle cx="134" cy="125" r="4"/><circle cx="154" cy="121" r="4"/><circle cx="173" cy="113" r="3.6"/></g>`,
  },
  {
    id: 'atolla', nombre: 'Medusa corona', latin: 'Atolla wyvillei', d: 1200, x: .66, reaccion: 'enciende',
    nota: 'Al sentirse descubierta gira como una sirena azul.',
    luces: [[58, 78, 16], [82, 90, 16], [106, 95, 16], [134, 95, 16], [158, 90, 16], [182, 78, 16], [120, 46, 26]],
    svg: `<g class="vaiven" fill="none" stroke="#e5626a" stroke-width="3" stroke-linecap="round"><path d="M66 88 C54 116 74 130 58 164"/><path d="M84 94 C74 120 94 138 80 172"/><path d="M104 98 C98 124 114 140 104 170"/><path d="M136 98 C130 126 148 138 138 172"/><path d="M156 94 C152 122 172 134 162 166"/><path d="M174 88 C172 112 192 126 184 156"/><path d="M120 98 C112 128 132 146 118 178" stroke="#ffb0a0" stroke-width="4"/></g>
      <path d="M46 76 C44 30 84 12 120 12 C156 12 196 30 194 76 C200 86 192 92 184 86 C180 98 170 100 164 92 C158 104 146 104 142 96 C136 106 124 106 120 98 C116 106 104 106 98 96 C94 104 82 104 76 92 C70 100 60 98 56 86 C48 92 40 86 46 76Z" fill="url(#g-atolla)"/>
      <path d="M58 64 C84 80 156 80 182 64" stroke="#ffc3a8" stroke-width="3" fill="none"/>
      <path d="M78 42 C98 54 142 54 162 42" stroke="#ffc3a8" stroke-width="2" fill="none" opacity=".7"/>
      <path d="M72 38 C82 26 96 21 108 20" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".6"/>
      <g class="fotoforo"><circle cx="58" cy="78" r="4"/><circle cx="82" cy="90" r="4"/><circle cx="106" cy="95" r="4"/><circle cx="134" cy="95" r="4"/><circle cx="158" cy="90" r="4"/><circle cx="182" cy="78" r="4"/></g>`,
  },
  {
    id: 'vampiro', nombre: 'Calamar vampiro', latin: 'Vampyroteuthis infernalis', d: 1700, x: .30, reaccion: 'huye',
    nota: 'Recoge la capa y se marcha. No muerde: come nieve marina.',
    luces: [[137, 78, 15]],
    svg: `<path class="aleteo" style="transform-origin:100% 100%" d="M92 40 C66 16 48 24 46 36 C56 48 74 54 92 54Z" fill="#a83a3c"/>
      <path class="aleteo" style="transform-origin:0 100%;animation-direction:alternate-reverse" d="M148 40 C174 16 192 24 194 36 C184 48 166 54 148 54Z" fill="#a83a3c"/>
      <g class="vaiven"><path d="M84 88 C54 108 42 138 34 170 C50 160 56 158 64 168 C74 154 82 156 90 172 C98 156 110 156 118 174 C128 156 138 156 148 172 C156 156 166 154 176 168 C184 158 192 160 206 170 C198 138 186 108 156 88Z" fill="url(#g-vampiro)"/>
      <g stroke="#d9786a" stroke-width="2.5" fill="none" opacity=".8"><path d="M96 98 C80 120 70 142 64 166"/><path d="M108 100 C100 126 94 148 90 170"/><path d="M120 100 V172"/><path d="M132 100 C140 126 146 148 148 170"/><path d="M144 98 C160 120 170 142 176 166"/></g></g>
      <path d="M120 14 C154 14 164 58 160 98 C146 112 94 112 80 98 C76 58 86 14 120 14Z" fill="url(#g-vampiro)"/>
      <path d="M98 34 C102 24 110 21 118 21" stroke="#ffb09a" stroke-width="4" stroke-linecap="round" fill="none" opacity=".7"/>
      <circle cx="137" cy="78" r="14" fill="#bdf6ff"/><circle cx="138" cy="78" r="9" fill="#2388c4"/><circle cx="139" cy="78" r="4.5" fill="#04141c"/>
      <ellipse cx="99" cy="78" rx="8" ry="13" fill="#bdf6ff"/><ellipse cx="100" cy="78" rx="5" ry="8.5" fill="#2388c4"/><circle cx="101" cy="78" r="3.5" fill="#04141c"/>`,
  },
  {
    id: 'rape', nombre: 'Rape abisal', latin: 'Melanocetus johnsonii', d: 2400, x: .64, reaccion: 'acerca',
    nota: 'Vino directo al foco. Creo que lo tomó por otro rape.',
    luces: [[204, 26, 30]],
    svg: `<path class="aleteo" style="transform-origin:100% 50%" d="M48 98 L6 66 C16 86 14 112 8 134Z" fill="#6a5140"/>
      <path d="M64 58 C74 34 92 28 104 40 L98 60Z M70 142 C78 166 96 168 104 150Z" fill="#6a5140"/>
      <path d="M36 98 C48 46 112 28 158 50 C178 60 190 72 194 82 L160 106 L196 132 C176 162 134 170 98 160 C64 150 44 128 36 98Z" fill="url(#g-rape)"/>
      <path d="M194 82 C172 84 156 92 146 106 C158 122 176 130 196 132 C184 116 184 98 194 82Z" fill="#1c0d10"/>
      <g fill="#fff6e2"><path d="M190 83 l-5 20 -5 -18Z M176 86 l-5 17 -5 -13Z M163 92 l-4 13 -5 -8Z M192 131 l-7 -21 -5 19Z M176 128 l-6 -18 -5 14Z M162 121 l-5 -13 -4 7Z"/></g>
      <path d="M142 48 C146 16 178 4 202 22" stroke="#8d6f5c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="204" cy="26" r="10" class="fotoforo"/><circle cx="204" cy="26" r="5" fill="#fff"/>
      <circle cx="150" cy="70" r="8" fill="#e9dcc0"/><circle cx="152" cy="70" r="4.5" fill="#120a08"/>
      <path class="aleteo" style="transform-origin:100% 50%" d="M112 112 C92 102 80 112 78 128 C92 134 106 130 112 118Z" fill="#8d6f5c"/>
      <g fill="#2d211c" opacity=".7"><circle cx="86" cy="80" r="4"/><circle cx="104" cy="66" r="3"/><circle cx="70" cy="104" r="3"/><circle cx="122" cy="144" r="4"/><circle cx="116" cy="82" r="2.5"/></g>`,
  },
  {
    id: 'dumbo', nombre: 'Pulpo dumbo', latin: 'Grimpoteuthis', d: 3600, x: .28, reaccion: 'huye',
    nota: 'Se fue aleteando con las orejas, sin ninguna prisa.',
    luces: [[142, 84, 12]],
    svg: `<path class="aleteo" style="transform-origin:100% 80%" d="M82 58 C56 14 24 18 24 40 C26 62 58 74 82 74Z" fill="#f0a184"/>
      <path class="aleteo" style="transform-origin:0 80%;animation-direction:alternate-reverse" d="M158 58 C184 14 216 18 216 40 C214 62 182 74 158 74Z" fill="#f0a184"/>
      <g class="vaiven"><path d="M78 96 C58 118 42 128 30 154 C46 150 54 152 62 160 C70 150 80 152 88 166 C96 154 108 154 118 170 C130 154 142 154 152 166 C160 152 170 150 178 160 C186 152 194 150 210 154 C198 128 182 118 162 96Z" fill="#d97f6e"/>
      <g stroke="#ffd9bd" stroke-width="3" stroke-linecap="round" fill="none"><path d="M88 106 C74 126 66 142 62 156"/><path d="M104 110 C96 132 92 148 88 162"/><path d="M120 110 V164"/><path d="M136 110 C144 132 148 148 152 162"/><path d="M152 106 C166 126 174 142 178 156"/></g></g>
      <path d="M120 16 C160 16 172 60 166 102 C148 118 92 118 74 102 C68 60 80 16 120 16Z" fill="url(#g-dumbo)"/>
      <path d="M94 42 C98 31 106 26 116 25" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>
      <circle cx="98" cy="84" r="9" fill="#2a1218"/><circle cx="142" cy="84" r="9" fill="#2a1218"/><circle cx="101" cy="81" r="3" fill="#fff"/><circle cx="145" cy="81" r="3" fill="#fff"/>
      <path d="M112 98 C116 102 124 102 128 98" stroke="#7d3238" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  },
  {
    id: 'pepino', nombre: 'Pepino nadador', latin: 'Enypniastes eximia', d: 4900, x: .62, reaccion: 'enciende',
    nota: 'Se le ve la cena por dentro. Brilla para asustar a quien lo toca.',
    luces: [[84, 60, 20], [120, 40, 22], [156, 60, 20], [100, 100, 20], [142, 100, 20], [120, 134, 18]],
    svg: `<g class="vaiven" fill="#e05b80" opacity=".9"><path d="M72 124 C62 146 70 156 62 172 C82 168 84 150 90 138Z"/><path d="M98 140 C92 158 102 164 98 180 C114 170 114 154 114 144Z"/><path d="M128 144 C130 158 126 170 142 180 C140 164 150 156 144 140Z"/><path d="M152 138 C158 152 158 166 178 172 C172 156 180 146 168 124Z"/></g>
      <path d="M66 46 C60 14 86 8 92 18 C100 2 114 4 120 14 C126 4 140 2 148 18 C154 8 180 14 174 46Z" fill="#f28aa2" opacity=".85"/>
      <path d="M120 24 C172 24 190 64 182 104 C174 140 146 152 120 152 C94 152 66 140 58 104 C50 64 68 24 120 24Z" fill="url(#g-pepino)"/>
      <path d="M112 44 C92 58 142 70 124 84 C98 100 148 106 122 128" stroke="#5c0c2e" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M78 58 C84 44 96 38 106 36" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6"/>
      <g class="fotoforo" opacity=".85"><circle cx="84" cy="60" r="3"/><circle cx="156" cy="60" r="3"/><circle cx="96" cy="104" r="3"/><circle cx="146" cy="104" r="3"/><circle cx="76" cy="86" r="2.5"/><circle cx="164" cy="86" r="2.5"/></g>`,
  },
  {
    id: 'caracol', nombre: 'Pez caracol', latin: 'Pseudoliparis swirei', d: 7600, x: .60, reaccion: 'acerca',
    nota: 'Blando como la gelatina, y vive donde se aplastaría un submarino.',
    luces: [[196, 74, 11]],
    svg: `<path d="M4 90 C34 72 66 58 96 54 C136 38 186 40 212 66 C226 82 222 102 206 112 C172 132 132 134 100 126 C68 120 36 106 4 90Z" fill="url(#g-caracol)"/>
      <path d="M120 88 C98 90 60 90 24 90" stroke="#d9929c" stroke-width="3" fill="none" opacity=".8"/>
      <path d="M116 72 l-8 -12 M96 76 l-8 -12 M76 80 l-6 -10 M116 104 l-8 12 M96 102 l-8 12 M76 98 l-6 10" stroke="#d9929c" stroke-width="2" opacity=".55"/>
      <ellipse cx="150" cy="102" rx="22" ry="14" fill="#e2776f" opacity=".6"/><ellipse cx="136" cy="96" rx="10" ry="8" fill="#a83f4d" opacity=".55"/>
      <circle cx="196" cy="74" r="6" fill="#1a1c28"/><circle cx="198" cy="72" r="2" fill="#fff"/>
      <path d="M220 92 C212 98 204 99 196 97" stroke="#b4636d" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="aleteo" style="transform-origin:100% 0" d="M172 104 C152 112 142 132 146 148 C164 146 178 130 184 112Z" fill="#fbdcd8" stroke="#d9929c" stroke-width="1.5"/>`,
  },
  {
    id: 'anfipodo', nombre: 'Anfípodo gigante', latin: 'Alicella gigantea', d: 9800, x: .44, reaccion: 'acerca',
    nota: 'Una pulga de mar del tamaño de una mano. Olió el cebo y vino.',
    luces: [[188, 62, 11]],
    svg: `<g fill="none" stroke="#f3cfa9" stroke-width="3" stroke-linecap="round"><path class="aleteo" style="transform-origin:0 100%" d="M200 54 C214 36 226 32 238 34"/><path class="aleteo" style="transform-origin:0 100%" d="M202 60 C218 50 230 52 238 58"/></g>
      <g class="vaiven" fill="none" stroke="#e8b48d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M176 88 l10 24 -10 14"/><path d="M160 94 l8 28 -12 14"/><path d="M142 96 l4 30 -14 14"/><path d="M122 96 l-2 30 -14 12"/><path d="M104 94 l-8 26 -14 8"/></g>
      <g fill="url(#g-anfipodo)" stroke="#a8674a" stroke-width="2.5"><path d="M50 118 C32 126 22 142 22 160 C38 158 54 146 64 132Z"/><path d="M62 88 C44 96 40 112 48 124 L72 130 L84 104Z"/><path d="M84 68 C66 74 58 86 62 98 L90 114 L104 88Z"/><path d="M108 54 C90 56 80 66 80 80 L98 106 L118 104 L122 72Z"/><path d="M132 46 C114 46 104 56 102 70 L116 106 L138 106 L142 66Z"/><path d="M156 42 C138 40 128 50 126 64 L136 106 L158 102 L164 62Z"/><path d="M174 42 C160 38 150 48 150 62 L156 100 L176 94 L184 60Z"/><path d="M174 42 C194 36 208 50 206 68 C202 84 188 92 174 90 C168 74 168 56 174 42Z"/></g>
      <ellipse cx="188" cy="62" rx="6" ry="8" fill="#3a1410"/><circle cx="190" cy="59" r="2.2" fill="#fff"/>`,
  },
];

export const REACCION = { huye: 'Huye de la luz', enciende: 'Se enciende', acerca: 'Se acerca a la luz' };
export const dibujo = c => `<svg class="svg-bicho" viewBox="0 0 240 180" aria-hidden="true" focusable="false">${c.svg}</svg>`;
