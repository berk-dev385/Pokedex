// BPG GlassDex Vol.11 · original Obsidian Black surface, extracted from the selected export.
// Decorative SVG only; Pokémon content and application logic remain separate.
let collectorFrame = 0;
function collectorSurfaceTemplate() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 480" font-family="Daytona, Calibri, Aptos, Segoe UI, sans-serif" class="collector-surface" aria-hidden="true" focusable="false" preserveAspectRatio="none">
        <defs>
            <linearGradient id="bpg-metal-4-front-metal" x1="78.67882181755229%" y1="9.0423977855504%" x2="21.32117818244771%" y2="90.9576022144496%">
                <stop offset="0%" stop-color="#07080b"/>
                <stop offset="18%" stop-color="#202127"/>
                <stop offset="38%" stop-color="#565760"/>
                <stop offset="53%" stop-color="#9d9894"/>
                <stop offset="75%" stop-color="#292a31"/>
                <stop offset="100%" stop-color="#0c0d10"/>
            </linearGradient>
            <linearGradient id="bpg-metal-4-front-edge" x1="0" y1="0" x2="1" y2="1">
                <stop stop-color="#e7c780"/>
                <stop offset=".35" stop-color="#202127"/>
                <stop offset=".67" stop-color="#e7c780"/>
                <stop offset="1" stop-color="#07080b"/>
            </linearGradient>
            <radialGradient id="bpg-metal-4-front-light" cx="50%" cy="30%" r="68%">
                <stop stop-color="#fff" stop-opacity="0.48750000000000004"/>
                <stop offset=".52" stop-color="#fff" stop-opacity="0.09"/>
                <stop offset="1" stop-color="#fff" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="bpg-metal-4-front-vignette">
                <stop offset=".48" stop-color="#000" stop-opacity="0"/>
                <stop offset="1" stop-color="#000" stop-opacity=".32"/>
            </radialGradient>
            <pattern id="bpg-metal-4-front-texture" width="4" height="4" patternUnits="userSpaceOnUse"/>
            <filter id="bpg-metal-4-front-metalfx" x="0" y="0" width="340" height="480" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="11" result="n"/>
                <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .7 .7 .7 0 -.3" result="bump"/>
                <feDiffuseLighting in="bump" surfaceScale="1.75" diffuseConstant="1.35" lighting-color="#fff" result="dif">
                    <fePointLight data-lamp="" data-x0="268" data-y0="101" x="268" y="101" z="300"/>
                </feDiffuseLighting>
                <feSpecularLighting in="bump" surfaceScale="1.75" specularConstant="1.18" specularExponent="31" lighting-color="#e7c780" result="spe">
                    <fePointLight data-lamp="" data-x0="268" data-y0="101" x="268" y="101" z="120"/>
                </feSpecularLighting>
                <feComposite in="spe" in2="SourceAlpha" operator="in" result="spm"/>
                <feBlend in="SourceGraphic" in2="dif" mode="multiply" result="lit"/>
                <feComposite in="lit" in2="spm" operator="arithmetic" k1="0" k2="1.12" k3="1" k4="0" result="sum"/>
                <feComposite in="sum" in2="SourceAlpha" operator="in"/>
            </filter>
            <filter id="bpg-metal-4-front-relief" x="-12%" y="-12%" width="124%" height="124%" color-interpolation-filters="sRGB">
                <feGaussianBlur in="SourceAlpha" stdDeviation="0.63" result="b"/>
                <feSpecularLighting in="b" surfaceScale="4.13" specularConstant="1.15" specularExponent="16" lighting-color="#e7c780" result="s">
                    <feDistantLight azimuth="305" elevation="36"/>
                </feSpecularLighting>
                <feComposite in="s" in2="SourceAlpha" operator="in" result="hi"/>
                <feOffset in="b" dx="-0.68" dy="0.97" result="so"/>
                <feFlood flood-color="#000" flood-opacity="0.57"/>
                <feComposite in2="so" operator="in" result="sh"/>
                <feMerge>
                    <feMergeNode in="sh"/>
                    <feMergeNode in="SourceGraphic"/>
                    <feMergeNode in="hi"/>
                </feMerge>
            </filter>
            <linearGradient id="bpg-metal-4-front-sheen" gradientTransform="rotate(0 .5 .5)" x1="0" y1="0" x2="1" y2=".55">
                <stop offset=".3" stop-color="#fff" stop-opacity="0"/>
                <stop offset=".43" stop-color="#fff" stop-opacity="0.22"/>
                <stop offset=".5" stop-color="#fff" stop-opacity="0.04"/>
                <stop offset=".57" stop-color="#fff" stop-opacity="0.17"/>
                <stop offset=".72" stop-color="#fff" stop-opacity="0"/>
            </linearGradient>
        </defs>
        <g data-layer="Card">
            <rect x="3" y="5" width="334" height="474" rx="15" fill="url(#bpg-metal-4-front-edge)"/>
            <g data-layer="MetalSurface">
                <g filter="url(#bpg-metal-4-front-metalfx)">
                    <rect x="3" y="3" width="334" height="474" rx="15" fill="url(#bpg-metal-4-front-metal)"/>
                    <rect x="3" y="3" width="334" height="474" rx="15" fill="url(#bpg-metal-4-front-texture)" opacity="0.432"/>
                    <rect x="3" y="3" width="334" height="474" rx="15" fill="url(#bpg-metal-4-front-vignette)"/>
                </g>
            </g>
            <g data-layer="BevelFrame">
                <g filter="url(#bpg-metal-4-front-relief)">
                    <rect x="3.5" y="3.5" width="333" height="473" rx="15" fill="none" stroke="#07080b" stroke-width="3"/>
                    <rect x="5.5" y="5.5" width="329" height="469" rx="13" fill="none" stroke="url(#bpg-metal-4-front-edge)" stroke-width="2.5"/>
                    <rect x="12" y="12" width="316" height="456" rx="9" fill="none" stroke="#e7c780" stroke-opacity=".72"/>
                    <rect x="15" y="15" width="310" height="450" rx="7" fill="none" stroke="#07080b" stroke-opacity=".65" stroke-width="1.2"/>
                </g>
            </g>
            <g data-layer="LightReflection">
                <rect x="3" y="3" width="334" height="474" rx="15" fill="url(#bpg-metal-4-front-light)" pointer-events="none"/>
                <rect x="3" y="3" width="334" height="474" rx="15" fill="url(#bpg-metal-4-front-sheen)" pointer-events="none"/>
            </g>
        </g>
    </svg>`;
}


// Vol.11 - Interactive collector lighting


function applyCollectorLight(panel, x, y) {
  panel.style.transform = 'perspective(1600px) scale(.94) rotateX(' + ((.5 - y) * 8) + 'deg) rotateY(' + ((x - .5) * 8) + 'deg)';
  const light = panel.querySelector('radialGradient[id$="-light"]');
  light.setAttribute('cx', x * 100 + '%');
  light.setAttribute('cy', y * 100 + '%');
  const lamps = panel.querySelectorAll('[data-lamp]');
  for (let i = 0; i < lamps.length; i++) {
    lamps[i].setAttribute('x', x * 340);
    lamps[i].setAttribute('y', y * 480);
  }
}

function moveCollector(event) {
  if (event.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const panel = document.querySelector('#dialogContent .dialog-panel');
  if (!panel) return;
  const rect = event.currentTarget.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / Math.max(1, rect.width)));
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / Math.max(1, rect.height)));
  cancelAnimationFrame(collectorFrame);
  collectorFrame = requestAnimationFrame(() => {
    if (panel.isConnected && document.getElementById('pokemonDialog').open) applyCollectorLight(panel, x, y);
  });
}

function resetCollector() {
  cancelAnimationFrame(collectorFrame);
  const panel = document.querySelector('#dialogContent .dialog-panel');
  if (!panel) return;
  panel.style.transform = '';
  const light = panel.querySelector('radialGradient[id$="-light"]');
  light.setAttribute('cx', '50%');
  light.setAttribute('cy', '30%');
  const lamps = panel.querySelectorAll('[data-lamp]');
  for (let i = 0; i < lamps.length; i++) {
    lamps[i].setAttribute('x', lamps[i].dataset.x0);
    lamps[i].setAttribute('y', lamps[i].dataset.y0);
  }
}