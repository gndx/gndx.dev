import type { APIRoute } from 'astro';
import { locales, type Locale } from '@i18n/config';
import { studio } from '@i18n/studio';
import { renderOgPng } from '@utils/generateBlogOgSvg';

export const prerender = true;
export const getStaticPaths = () => locales.map(locale => ({ params: { locale } }));

export const GET: APIRoute = async ({ params }) => {
  const lines = studio[params.locale as Locale].card.map(line =>
    line.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  );
  // Static version of the three-layer illustration on the Studio landing page.
  const layers = [2, 1, 0].map(i => `
    <g transform="translate(933 ${209 + i * 98})">
      <path d="M-188 0v19L0 122l188-103V0" fill="${i === 1 ? '#ff2530' : '#333'}" stroke="#888"/>
      <path d="M-188 0L0-103 188 0 0 103Z" fill="#171717" stroke="#aaa" stroke-width="2"/>
      <path d="M-164 0L0-90 164 0 0 90Z" fill="none" stroke="#666"/>
      <circle cx="-130" cy="53" r="4" fill="#fff"/>
    </g>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" stroke="#282828" fill="none"/>
    </pattern></defs>
    <rect width="1200" height="630" fill="#090909"/>
    <rect x="690" width="510" height="630" fill="url(#grid)"/>
    ${layers}
    <path d="M896 188l-39 21 39 21m74-42 39 21-39 21m-20-53-34 64" stroke="white" stroke-width="10" fill="none"/>
    <g font-family="Atkinson Hyperlegible" font-weight="700" fill="white">
      <text x="70" y="122" font-size="29" letter-spacing="3">OSCAR BARAJAS</text>
      <text x="66" y="280" font-size="100">GNDX Studio<tspan fill="#ff2530">.</tspan></text>
      <g font-size="46" fill="#d4d4d4">
        <text x="70" y="368">${lines[0]}</text>
        <text x="70" y="424">${lines[1]}</text>
      </g>
      <path d="M72 528h48" stroke="#ff2530" stroke-width="6"/>
      <text x="140" y="538" font-size="28">gndx.dev</text>
    </g>
  </svg>`;
  return new Response(await renderOgPng(svg), { headers: { 'Content-Type': 'image/png' } });
};
