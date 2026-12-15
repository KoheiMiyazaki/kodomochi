/* ==========================================================================
   こどもっち - 0〜1歳向け知育ミニゲーム集PWA
   1. 可変データ定義セクション（拡張性ハーネス・オンメモリSVG）
   ========================================================================== */

const STORAGE_KEY = 'kodomocchi_state_v1';

const APP_SETTINGS_DEFAULTS = {
  isMuted: false,
  playCounts: {},
};

const AGE_GROUPS = [
  {
    index: 0,
    title: '0〜1さい・さわる＆みる',
    subtitle: 'はじめての ゆびあそび',
    /* TODO: 画像・音声差し替え用パス */
    imageAssetPath: null,
  },
  {
    index: 1,
    title: '0〜1さい・うごく＆おと',
    subtitle: 'うごきと おとを たのしむ',
    /* TODO: 画像・音声差し替え用パス */
    imageAssetPath: null,
  },
  {
    index: 2,
    title: '0〜1さい・びっくり＆ひかり',
    subtitle: 'へんかと ひかりの せかい',
    /* TODO: 画像・音声差し替え用パス */
    imageAssetPath: null,
  },
];

/* --------------------------------------------------------------------------
   共通インラインSVGパーツ生成ヘルパー（オンメモリリソース原則）
   -------------------------------------------------------------------------- */
const SVG_ILLUSTRATIONS = {
  // くま・うさぎ・ねこ・ぱんだ・かえる（シャボン玉＆いないいないばあ）
  bearOpen: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="52" cy="54" r="28" fill="#E8A87C"/>
      <circle cx="52" cy="54" r="15" fill="#FFD3B6"/>
      <circle cx="148" cy="54" r="28" fill="#E8A87C"/>
      <circle cx="148" cy="54" r="15" fill="#FFD3B6"/>
      <circle cx="100" cy="108" r="68" fill="#F2B88D"/>
      <ellipse cx="100" cy="126" rx="32" ry="25" fill="#FFF6EC"/>
      <ellipse cx="100" cy="116" rx="10" ry="7" fill="#5D4037"/>
      <path d="M86 131 Q100 144 114 131" fill="none" stroke="#5D4037" stroke-width="5" stroke-linecap="round"/>
      <path d="M65 92 Q74 82 83 92" fill="none" stroke="#4A352E" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M117 92 Q126 82 135 92" fill="none" stroke="#4A352E" stroke-width="5.5" stroke-linecap="round"/>
      <ellipse cx="56" cy="112" rx="11" ry="7" fill="#FF9AA2" opacity="0.7"/>
      <ellipse cx="144" cy="112" rx="11" ry="7" fill="#FF9AA2" opacity="0.7"/>
    </svg>`,
  bearClosed: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="52" cy="54" r="28" fill="#E8A87C"/>
      <circle cx="52" cy="54" r="15" fill="#FFD3B6"/>
      <circle cx="148" cy="54" r="28" fill="#E8A87C"/>
      <circle cx="148" cy="54" r="15" fill="#FFD3B6"/>
      <circle cx="100" cy="108" r="68" fill="#F2B88D"/>
      <ellipse cx="100" cy="126" rx="32" ry="25" fill="#FFF6EC"/>
      <ellipse cx="100" cy="116" rx="10" ry="7" fill="#5D4037"/>
      <ellipse cx="68" cy="104" rx="28" ry="34" transform="rotate(-12 68 104)" fill="#E8A87C" stroke="#D18E62" stroke-width="3"/>
      <ellipse cx="132" cy="104" rx="28" ry="34" transform="rotate(12 132 104)" fill="#E8A87C" stroke="#D18E62" stroke-width="3"/>
      <circle cx="62" cy="96" r="8" fill="#FFD3B6"/>
      <circle cx="138" cy="96" r="8" fill="#FFD3B6"/>
    </svg>`,
  rabbitOpen: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="70" cy="46" rx="17" ry="42" transform="rotate(-8 70 46)" fill="#FFFFFF" stroke="#EBCFD4" stroke-width="4"/>
      <ellipse cx="70" cy="48" rx="9" ry="28" transform="rotate(-8 70 48)" fill="#FFB7C5"/>
      <ellipse cx="130" cy="46" rx="17" ry="42" transform="rotate(8 130 46)" fill="#FFFFFF" stroke="#EBCFD4" stroke-width="4"/>
      <ellipse cx="130" cy="48" rx="9" ry="28" transform="rotate(8 130 48)" fill="#FFB7C5"/>
      <circle cx="100" cy="118" r="62" fill="#FFFFFF" stroke="#EBCFD4" stroke-width="4"/>
      <ellipse cx="100" cy="122" rx="7" ry="5" fill="#FF8FA3"/>
      <path d="M88 132 Q100 144 112 132" fill="none" stroke="#6D5459" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M68 104 Q77 94 86 104" fill="none" stroke="#5A4549" stroke-width="5" stroke-linecap="round"/>
      <path d="M114 104 Q123 94 132 104" fill="none" stroke="#5A4549" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="122" rx="11" ry="7" fill="#FFB3C1" opacity="0.75"/>
      <ellipse cx="140" cy="122" rx="11" ry="7" fill="#FFB3C1" opacity="0.75"/>
    </svg>`,
  rabbitClosed: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="70" cy="46" rx="17" ry="42" transform="rotate(-8 70 46)" fill="#FFFFFF" stroke="#EBCFD4" stroke-width="4"/>
      <ellipse cx="70" cy="48" rx="9" ry="28" transform="rotate(-8 70 48)" fill="#FFB7C5"/>
      <ellipse cx="130" cy="46" rx="17" ry="42" transform="rotate(8 130 46)" fill="#FFFFFF" stroke="#EBCFD4" stroke-width="4"/>
      <ellipse cx="130" cy="48" rx="9" ry="28" transform="rotate(8 130 48)" fill="#FFB7C5"/>
      <circle cx="100" cy="118" r="62" fill="#FFFFFF" stroke="#EBCFD4" stroke-width="4"/>
      <ellipse cx="70" cy="112" rx="26" ry="32" transform="rotate(-10 70 112)" fill="#FFF5F7" stroke="#E4C1C8" stroke-width="3"/>
      <ellipse cx="130" cy="112" rx="26" ry="32" transform="rotate(10 130 112)" fill="#FFF5F7" stroke="#E4C1C8" stroke-width="3"/>
    </svg>`,
  catOpen: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="44,88 54,36 92,66" fill="#FFD27D"/>
      <polygon points="52,80 58,48 82,67" fill="#FFA8B8"/>
      <polygon points="156,88 146,36 108,66" fill="#FFD27D"/>
      <polygon points="148,80 142,48 118,67" fill="#FFA8B8"/>
      <circle cx="100" cy="114" r="62" fill="#FFE09E"/>
      <path d="M68 100 Q77 90 86 100" fill="none" stroke="#5A4636" stroke-width="5" stroke-linecap="round"/>
      <path d="M114 100 Q123 90 132 100" fill="none" stroke="#5A4636" stroke-width="5" stroke-linecap="round"/>
      <polygon points="94,114 106,114 100,121" fill="#FF8599"/>
      <path d="M88 127 Q100 138 112 127" fill="none" stroke="#5A4636" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="42" y1="114" x2="68" y2="118" stroke="#9D8164" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="42" y1="126" x2="68" y2="125" stroke="#9D8164" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="158" y1="114" x2="132" y2="118" stroke="#9D8164" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="158" y1="126" x2="132" y2="125" stroke="#9D8164" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="62" cy="118" rx="10" ry="6" fill="#FF9AA2" opacity="0.65"/>
      <ellipse cx="138" cy="118" rx="10" ry="6" fill="#FF9AA2" opacity="0.65"/>
    </svg>`,
  catClosed: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="44,88 54,36 92,66" fill="#FFD27D"/>
      <polygon points="156,88 146,36 108,66" fill="#FFD27D"/>
      <circle cx="100" cy="114" r="62" fill="#FFE09E"/>
      <ellipse cx="70" cy="110" rx="26" ry="32" transform="rotate(-12 70 110)" fill="#FFD27D" stroke="#E6B35C" stroke-width="3"/>
      <ellipse cx="130" cy="110" rx="26" ry="32" transform="rotate(12 130 110)" fill="#FFD27D" stroke="#E6B35C" stroke-width="3"/>
    </svg>`,
  pandaOpen: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="54" cy="56" r="24" fill="#3D3A4B"/>
      <circle cx="146" cy="56" r="24" fill="#3D3A4B"/>
      <circle cx="100" cy="112" r="64" fill="#FFFFFF" stroke="#E4E1DC" stroke-width="4"/>
      <ellipse cx="72" cy="104" rx="18" ry="22" transform="rotate(18 72 104)" fill="#3D3A4B"/>
      <ellipse cx="128" cy="104" rx="18" ry="22" transform="rotate(-18 128 104)" fill="#3D3A4B"/>
      <path d="M64 102 Q72 94 80 102" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      <path d="M120 102 Q128 94 136 102" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="100" cy="122" rx="9" ry="6" fill="#3D3A4B"/>
      <path d="M88 134 Q100 146 112 134" fill="none" stroke="#3D3A4B" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="56" cy="124" rx="10" ry="6" fill="#FF9AA2" opacity="0.7"/>
      <ellipse cx="144" cy="124" rx="10" ry="6" fill="#FF9AA2" opacity="0.7"/>
    </svg>`,
  pandaClosed: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="54" cy="56" r="24" fill="#3D3A4B"/>
      <circle cx="146" cy="56" r="24" fill="#3D3A4B"/>
      <circle cx="100" cy="112" r="64" fill="#FFFFFF" stroke="#E4E1DC" stroke-width="4"/>
      <ellipse cx="70" cy="108" rx="26" ry="32" transform="rotate(-10 70 108)" fill="#3D3A4B"/>
      <ellipse cx="130" cy="108" rx="26" ry="32" transform="rotate(10 130 108)" fill="#3D3A4B"/>
    </svg>`,
  frogOpen: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="68" r="24" fill="#8ED98C"/>
      <circle cx="136" cy="68" r="24" fill="#8ED98C"/>
      <ellipse cx="100" cy="116" rx="68" ry="52" fill="#8ED98C"/>
      <ellipse cx="100" cy="134" rx="48" ry="26" fill="#DCF5C8"/>
      <circle cx="64" cy="68" r="14" fill="#FFFFFF"/>
      <circle cx="136" cy="68" r="14" fill="#FFFFFF"/>
      <path d="M56 70 Q64 60 72 70" fill="none" stroke="#365A35" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M128 70 Q136 60 144 70" fill="none" stroke="#365A35" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M72 118 Q100 144 128 118" fill="none" stroke="#365A35" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="52" cy="114" rx="11" ry="7" fill="#FF9AA2" opacity="0.7"/>
      <ellipse cx="148" cy="114" rx="11" ry="7" fill="#FF9AA2" opacity="0.7"/>
    </svg>`,
  frogClosed: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="68" r="24" fill="#8ED98C"/>
      <circle cx="136" cy="68" r="24" fill="#8ED98C"/>
      <ellipse cx="100" cy="116" rx="68" ry="52" fill="#8ED98C"/>
      <ellipse cx="68" cy="84" rx="26" ry="30" transform="rotate(-12 68 84)" fill="#70C36E" stroke="#57A955" stroke-width="3"/>
      <ellipse cx="132" cy="84" rx="26" ry="30" transform="rotate(12 132 84)" fill="#70C36E" stroke="#57A955" stroke-width="3"/>
    </svg>`,

  // タマゴから飛び出す10種類のサプライズSVG
  chick: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="120" rx="56" ry="52" fill="#FFE066" stroke="#F4B942" stroke-width="4"/>
      <ellipse cx="50" cy="122" rx="14" ry="20" transform="rotate(20 50 122)" fill="#FFD166"/>
      <ellipse cx="150" cy="122" rx="14" ry="20" transform="rotate(-20 150 122)" fill="#FFD166"/>
      <path d="M92 68 Q100 50 108 68" fill="#FFE066" stroke="#F4B942" stroke-width="4"/>
      <circle cx="80" cy="106" r="7" fill="#433831"/><circle cx="78" cy="103" r="2.5" fill="#FFFFFF"/>
      <circle cx="120" cy="106" r="7" fill="#433831"/><circle cx="118" cy="103" r="2.5" fill="#FFFFFF"/>
      <polygon points="92,118 108,118 100,130" fill="#FF8C42"/>
      <ellipse cx="66" cy="120" rx="10" ry="6" fill="#FF9AA2" opacity="0.65"/>
      <ellipse cx="134" cy="120" rx="10" ry="6" fill="#FF9AA2" opacity="0.65"/>
    </svg>`,
  dinosaur: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="62,48 76,34 86,52" fill="#FFD166"/>
      <polygon points="48,74 60,56 72,72" fill="#FFD166"/>
      <polygon points="42,102 52,86 64,102" fill="#FFD166"/>
      <path d="M60 154 C54 114 66 56 106 54 C138 52 152 72 150 92 C148 106 130 110 124 112 C136 122 142 146 136 164 L64 164 Z" fill="#74C69D" stroke="#40916C" stroke-width="4"/>
      <ellipse cx="108" cy="134" rx="22" ry="26" fill="#D8F3DC"/>
      <circle cx="118" cy="76" r="7" fill="#2D4739"/><circle cx="116" cy="74" r="2.5" fill="#FFFFFF"/>
      <path d="M124 94 Q136 100 146 92" fill="none" stroke="#2D4739" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="114" cy="92" rx="8" ry="5" fill="#FF9AA2" opacity="0.6"/>
    </svg>`,
  apple: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 60 Q106 34 126 30" fill="none" stroke="#6F4E37" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="122" cy="40" rx="18" ry="10" transform="rotate(-24 122 40)" fill="#52B788"/>
      <path d="M100 60 C76 48 42 62 42 104 C42 148 72 172 90 168 C96 167 100 162 100 162 C100 162 104 167 110 168 C128 172 158 148 158 104 C158 62 124 48 100 60 Z" fill="#FF595E" stroke="#D93D42" stroke-width="4"/>
      <ellipse cx="70" cy="86" rx="10" ry="18" transform="rotate(20 70 86)" fill="#FFFFFF" opacity="0.35"/>
      <circle cx="82" cy="108" r="6" fill="#433831"/><circle cx="118" cy="108" r="6" fill="#433831"/>
      <path d="M90 124 Q100 134 110 124" fill="none" stroke="#433831" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`,
  strawberry: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 168 C54 156 38 100 54 66 C66 44 134 44 146 66 C162 100 146 156 100 168 Z" fill="#FF595E" stroke="#D93D42" stroke-width="4"/>
      <path d="M62 60 L82 38 L100 54 L118 38 L138 60 L100 68 Z" fill="#52B788"/>
      <circle cx="76" cy="92" r="4.5" fill="#FFE66D"/>
      <circle cx="124" cy="92" r="4.5" fill="#FFE66D"/>
      <circle cx="100" cy="116" r="4.5" fill="#FFE66D"/>
      <circle cx="82" cy="136" r="4.5" fill="#FFE66D"/>
      <circle cx="118" cy="136" r="4.5" fill="#FFE66D"/>
      <circle cx="84" cy="100" r="5.5" fill="#433831"/><circle cx="116" cy="100" r="5.5" fill="#433831"/>
      <path d="M92 114 Q100 122 108 114" fill="none" stroke="#433831" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  penguin: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="112" rx="58" ry="64" fill="#4B5D78"/>
      <ellipse cx="100" cy="122" rx="42" ry="48" fill="#FFFFFF"/>
      <ellipse cx="44" cy="118" rx="14" ry="30" transform="rotate(18 44 118)" fill="#4B5D78"/>
      <ellipse cx="156" cy="118" rx="14" ry="30" transform="rotate(-18 156 118)" fill="#4B5D78"/>
      <circle cx="80" cy="94" r="6.5" fill="#2D3748"/><circle cx="78" cy="91" r="2.5" fill="#FFFFFF"/>
      <circle cx="120" cy="94" r="6.5" fill="#2D3748"/><circle cx="118" cy="91" r="2.5" fill="#FFFFFF"/>
      <polygon points="90,104 110,104 100,116" fill="#FFA94D"/>
      <ellipse cx="78" cy="172" rx="16" ry="8" fill="#FFA94D"/>
      <ellipse cx="122" cy="172" rx="16" ry="8" fill="#FFA94D"/>
    </svg>`,
  turtle: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="150" cy="112" rx="22" ry="18" fill="#8CD790"/>
      <circle cx="156" cy="106" r="5" fill="#2D4739"/><circle cx="154" cy="104" r="2" fill="#FFFFFF"/>
      <path d="M40 124 C40 68 134 68 134 124 Z" fill="#52B788" stroke="#2D6A4F" stroke-width="5"/>
      <path d="M68 96 L88 80 L108 96 L88 112 Z" fill="#74C69D"/>
      <ellipse cx="62" cy="142" rx="14" ry="16" fill="#8CD790"/>
      <ellipse cx="114" cy="142" rx="14" ry="16" fill="#8CD790"/>
      <rect x="34" y="122" width="106" height="12" rx="6" fill="#D8F3DC"/>
    </svg>`,
  banana: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M42 138 C78 172 148 152 164 62 C168 44 150 34 142 48 C126 106 86 128 48 118 C34 114 30 128 42 138 Z" fill="#FFE066" stroke="#F4B942" stroke-width="5" stroke-linejoin="round"/>
      <rect x="148" y="34" width="10" height="14" rx="4" transform="rotate(24 148 34)" fill="#8D6E63"/>
      <circle cx="102" cy="114" r="5.5" fill="#433831"/><circle cx="126" cy="100" r="5.5" fill="#433831"/>
      <path d="M110 120 Q120 126 126 116" fill="none" stroke="#433831" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  pig: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="48,76 54,38 86,58" fill="#FFB3C6"/>
      <polygon points="152,76 146,38 114,58" fill="#FFB3C6"/>
      <circle cx="100" cy="112" r="62" fill="#FFC2D1" stroke="#FF9EBB" stroke-width="4"/>
      <ellipse cx="100" cy="124" rx="24" ry="17" fill="#FF8FA3"/>
      <circle cx="91" cy="124" r="4.5" fill="#5A2A38"/>
      <circle cx="109" cy="124" r="4.5" fill="#5A2A38"/>
      <circle cx="72" cy="98" r="6.5" fill="#433831"/><circle cx="70" cy="95" r="2.5" fill="#FFFFFF"/>
      <circle cx="128" cy="98" r="6.5" fill="#433831"/><circle cx="126" cy="95" r="2.5" fill="#FFFFFF"/>
      <path d="M88 148 Q100 158 112 148" fill="none" stroke="#5A2A38" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  rocket: `
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
      <path d="M100 24 C130 54 134 104 124 142 L76 142 C66 104 70 54 100 24 Z" fill="#FFFFFF" stroke="#FF6B6B" stroke-width="5"/>
      <path d="M100 24 C115 39 123 56 126 72 L74 72 C77 56 85 39 100 24 Z" fill="#FF6B6B"/>
      <polygon points="72,114 46,150 76,142" fill="#4DABF7"/>
      <polygon points="128,114 154,150 124,142" fill="#4DABF7"/>
      <circle cx="100" cy="98" r="18" fill="#A5D8FF" stroke="#339AF0" stroke-width="5"/>
      <polygon points="84,144 116,144 100,180" fill="#FFD166"/>
    </svg>`,

  // 昼・夜パターンSVG（各4パターン）
  daySunClouds: `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <circle cx="160" cy="108" r="56" fill="#FFD43B" stroke="#FFA94D" stroke-width="6"/>
      <g stroke="#FFD43B" stroke-width="8" stroke-linecap="round">
        <line x1="160" y1="22" x2="160" y2="38"/><line x1="160" y1="178" x2="160" y2="194"/>
        <line x1="74" y1="108" x2="90" y2="108"/><line x1="230" y1="108" x2="246" y2="108"/>
        <line x1="99" y1="47" x2="110" y2="58"/><line x1="210" y1="158" x2="221" y2="169"/>
        <line x1="221" y1="47" x2="210" y2="58"/><line x1="110" y1="158" x2="99" y2="169"/>
      </g>
      <circle cx="142" cy="102" r="5.5" fill="#5A3E28"/><circle cx="178" cy="102" r="5.5" fill="#5A3E28"/>
      <path d="M144 120 Q160 134 176 120" fill="none" stroke="#5A3E28" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="128" cy="114" rx="8" ry="5" fill="#FF8787" opacity="0.55"/>
      <ellipse cx="192" cy="114" rx="8" ry="5" fill="#FF8787" opacity="0.55"/>
      <g fill="#FFFFFF">
        <circle cx="66" cy="186" r="24"/><circle cx="92" cy="176" r="30"/><circle cx="122" cy="188" r="22"/>
        <circle cx="206" cy="184" r="22"/><circle cx="234" cy="174" r="28"/><circle cx="262" cy="186" r="22"/>
      </g>
    </svg>`,
  dayRainbow: `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 200 A120 120 0 0 1 280 200" fill="none" stroke="#FF6B6B" stroke-width="18" stroke-linecap="round"/>
      <path d="M58 200 A102 102 0 0 1 262 200" fill="none" stroke="#FFD43B" stroke-width="18" stroke-linecap="round"/>
      <path d="M76 200 A84 84 0 0 1 244 200" fill="none" stroke="#69DB7C" stroke-width="18" stroke-linecap="round"/>
      <path d="M94 200 A66 66 0 0 1 226 200" fill="none" stroke="#74C0FC" stroke-width="18" stroke-linecap="round"/>
      <circle cx="264" cy="54" r="28" fill="#FFE066" stroke="#FFA94D" stroke-width="4"/>
      <g fill="#FFFFFF">
        <circle cx="52" cy="202" r="22"/><circle cx="78" cy="196" r="26"/><circle cx="104" cy="204" r="20"/>
        <circle cx="216" cy="204" r="20"/><circle cx="242" cy="196" r="26"/><circle cx="268" cy="202" r="22"/>
      </g>
    </svg>`,
  dayButterflies: `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <circle cx="72" cy="64" r="34" fill="#FFE066" stroke="#FFA94D" stroke-width="5"/>
      <g transform="translate(150 96)">
        <ellipse cx="-24" cy="-14" rx="22" ry="18" fill="#FF9AA2"/>
        <ellipse cx="24" cy="-14" rx="22" ry="18" fill="#FF9AA2"/>
        <ellipse cx="-20" cy="14" rx="16" ry="14" fill="#FFD166"/>
        <ellipse cx="20" cy="14" rx="16" ry="14" fill="#FFD166"/>
        <rect x="-4" y="-22" width="8" height="46" rx="4" fill="#5A4636"/>
      </g>
      <g transform="translate(242 74) scale(0.75)">
        <ellipse cx="-24" cy="-14" rx="22" ry="18" fill="#A5D8FF"/>
        <ellipse cx="24" cy="-14" rx="22" ry="18" fill="#A5D8FF"/>
        <ellipse cx="-20" cy="14" rx="16" ry="14" fill="#B5EAD7"/>
        <ellipse cx="20" cy="14" rx="16" ry="14" fill="#B5EAD7"/>
        <rect x="-4" y="-22" width="8" height="46" rx="4" fill="#5A4636"/>
      </g>
      <path d="M0 205 Q160 175 320 205 L320 260 L0 260 Z" fill="#8CE99A"/>
      <circle cx="80" cy="216" r="14" fill="#FF8FA3"/><circle cx="80" cy="216" r="6" fill="#FFE066"/>
      <circle cx="164" cy="208" r="16" fill="#FFFFFF"/><circle cx="164" cy="208" r="7" fill="#FFD43B"/>
      <circle cx="248" cy="218" r="14" fill="#FFD6E0"/><circle cx="248" cy="218" r="6" fill="#FFE066"/>
    </svg>`,
  dayBalloon: `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <circle cx="64" cy="56" r="28" fill="#FFE066"/>
      <ellipse cx="164" cy="100" rx="52" ry="60" fill="#FF8FA3"/>
      <path d="M164 40 Q138 100 164 160" fill="none" stroke="#FFE066" stroke-width="18"/>
      <path d="M164 40 Q190 100 164 160" fill="none" stroke="#74C0FC" stroke-width="14"/>
      <line x1="146" y1="158" x2="152" y2="184" stroke="#6D5449" stroke-width="3"/>
      <line x1="182" y1="158" x2="176" y2="184" stroke="#6D5449" stroke-width="3"/>
      <rect x="146" y="182" width="36" height="24" rx="6" fill="#E6AE75" stroke="#B67B45" stroke-width="3"/>
      <g fill="#FFFFFF" opacity="0.9">
        <circle cx="242" cy="96" r="18"/><circle cx="264" cy="88" r="24"/><circle cx="286" cy="98" r="16"/>
      </g>
    </svg>`,

  nightCrescent: `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <path d="M188 42 C136 42 96 84 96 134 C96 184 136 218 192 208 C154 196 138 164 138 130 C138 88 156 60 188 42 Z" fill="#FFE66D"/>
      <path d="M62 66 L68 80 L82 86 L68 92 L62 106 L56 92 L42 86 L56 80 Z" fill="#FFF3BF"/>
      <path d="M248 82 L254 96 L268 102 L254 108 L248 122 L242 108 L228 102 L242 96 Z" fill="#A5D8FF"/>
      <path d="M226 176 L230 186 L240 190 L230 194 L226 204 L222 194 L212 190 L222 186 Z" fill="#FFE66D"/>
      <circle cx="94" cy="194" r="5" fill="#FFFFFF"/><circle cx="272" cy="48" r="4" fill="#FFFFFF"/><circle cx="48" cy="146" r="4" fill="#FFD6E0"/>
    </svg>`,
  nightSleepMoon: `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <circle cx="160" cy="112" r="56" fill="#FFE66D"/>
      <path d="M132 108 Q142 116 152 108" fill="none" stroke="#5A4636" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M168 108 Q178 116 188 108" fill="none" stroke="#5A4636" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="160" cy="128" r="5" fill="#FF8FA3"/>
      <g fill="#B8C4F2">
        <circle cx="100" cy="176" r="26"/><circle cx="136" cy="166" r="34"/><circle cx="178" cy="168" r="32"/><circle cx="216" cy="178" r="24"/>
      </g>
      <path d="M66 54 L70 64 L80 68 L70 72 L66 82 L62 72 L52 68 L62 64 Z" fill="#FFFFFF"/>
      <path d="M254 62 L258 72 L268 76 L258 80 L254 90 L250 80 L240 76 L250 72 Z" fill="#FFE66D"/>
    </svg>`,
  nightShootingStars: `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <circle cx="76" cy="70" r="32" fill="#FFF3BF"/>
      <line x1="258" y1="48" x2="178" y2="110" stroke="#A5D8FF" stroke-width="6" stroke-linecap="round"/>
      <path d="M174 96 L180 108 L192 114 L180 120 L174 132 L168 120 L156 114 L168 108 Z" fill="#FFE66D"/>
      <line x1="278" y1="126" x2="210" y2="176" stroke="#FFD6E0" stroke-width="5" stroke-linecap="round"/>
      <path d="M206 164 L211 174 L221 179 L211 184 L206 194 L201 184 L191 179 L201 174 Z" fill="#FFF3BF"/>
      <circle cx="64" cy="168" r="5" fill="#FFFFFF"/><circle cx="122" cy="198" r="4" fill="#A5D8FF"/><circle cx="144" cy="54" r="4" fill="#FFFFFF"/>
    </svg>`,
  nightPlanet: `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg">
      <circle cx="160" cy="126" r="48" fill="#B197FC"/>
      <ellipse cx="160" cy="126" rx="88" ry="22" transform="rotate(-18 160 126)" fill="none" stroke="#FFD43B" stroke-width="10"/>
      <path d="M114 114 A48 48 0 0 1 206 114" fill="#B197FC"/>
      <path d="M62 66 L67 78 L79 83 L67 88 L62 100 L57 88 L45 83 L57 78 Z" fill="#FFE66D"/>
      <path d="M258 64 L262 74 L272 78 L262 82 L258 92 L254 82 L244 78 L254 74 Z" fill="#9BF6FF"/>
      <circle cx="84" cy="196" r="5" fill="#FFFFFF"/><circle cx="242" cy="194" r="5" fill="#FFD6E0"/>
    </svg>`,
};

/* --------------------------------------------------------------------------
   9つのミニゲーム一覧データ（すべて0〜1歳向け・ホーム3×3グリッド）
   -------------------------------------------------------------------------- */
const MINI_GAMES_DATA = [
  // 上段：さわる＆みる
  {
    id: 'bubbles',
    ageGroup: 0,
    title: 'シャボン玉とおと',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="38" cy="46" r="24" fill="#BDE7FF" stroke="#74C6FF" stroke-width="3"/>
        <ellipse cx="30" cy="36" rx="7" ry="4" transform="rotate(-30 30 36)" fill="#FFFFFF" opacity="0.85"/>
        <circle cx="68" cy="36" r="16" fill="#FFD6E4" stroke="#FF9EBB" stroke-width="3"/>
        <circle cx="66" cy="70" r="18" fill="#D5F7E6" stroke="#7AE0B3" stroke-width="3"/>
        <path d="M52 18 L55 24 L61 27 L55 30 L52 36 L49 30 L43 27 L49 24 Z" fill="#FFD166"/>
      </svg>`,
  },
  {
    id: 'peekaboo',
    ageGroup: 0,
    title: 'いないいないばあ',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="28" cy="30" r="13" fill="#E8A87C"/>
        <circle cx="72" cy="30" r="13" fill="#E8A87C"/>
        <circle cx="50" cy="54" r="32" fill="#F2B88D"/>
        <ellipse cx="50" cy="63" rx="15" ry="12" fill="#FFF6EC"/>
        <ellipse cx="50" cy="57" rx="5" ry="3.5" fill="#5D4037"/>
        <ellipse cx="35" cy="51" rx="12" ry="15" transform="rotate(-10 35 51)" fill="#E8A87C" stroke="#D18E62" stroke-width="2.5"/>
        <ellipse cx="65" cy="51" rx="12" ry="15" transform="rotate(10 65 51)" fill="#E8A87C" stroke="#D18E62" stroke-width="2.5"/>
      </svg>`,
  },
  {
    id: 'kaleidoscope',
    ageGroup: 0,
    title: 'ひかりの万華鏡',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="40" fill="#2B3158"/>
        <circle cx="50" cy="50" r="28" fill="none" stroke="#FF9EBB" stroke-width="3" opacity="0.8"/>
        <circle cx="50" cy="50" r="16" fill="none" stroke="#9BF6FF" stroke-width="3" opacity="0.9"/>
        <path d="M50 18 L55 45 L82 50 L55 55 L50 82 L45 55 L18 50 L45 45 Z" fill="#FFE66D" opacity="0.9"/>
      </svg>`,
  },

  // 中段：うごく＆おと
  {
    id: 'bath_duck',
    ageGroup: 1,
    title: 'おふろでアヒル',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="54" width="84" height="32" rx="14" fill="#9ADDFB"/>
        <ellipse cx="50" cy="54" rx="22" ry="16" fill="#FFE066"/>
        <circle cx="60" cy="36" r="13" fill="#FFE066"/>
        <polygon points="71,34 83,38 71,42" fill="#FF8C42"/>
        <circle cx="62" cy="33" r="2.6" fill="#433831"/>
        <path d="M18 68 Q34 62 50 68 Q66 74 82 68" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
  },
  {
    id: 'rolling_ball',
    ageGroup: 1,
    title: 'コロコロさかみち',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <line x1="14" y1="36" x2="78" y2="54" stroke="#E8A87C" stroke-width="8" stroke-linecap="round"/>
        <line x1="86" y1="68" x2="22" y2="84" stroke="#F4A261" stroke-width="8" stroke-linecap="round"/>
        <circle cx="38" cy="30" r="13" fill="#FF758F"/>
        <circle cx="34" cy="26" r="4" fill="#FFFFFF" opacity="0.7"/>
        <circle cx="64" cy="60" r="11" fill="#74C0FC"/>
      </svg>`,
  },
  {
    id: 'trampoline',
    ageGroup: 1,
    title: 'トランポリン音階',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="70" width="72" height="12" rx="6" fill="#FF8FA3"/>
        <line x1="24" y1="82" x2="24" y2="90" stroke="#433831" stroke-width="4" stroke-linecap="round"/>
        <line x1="76" y1="82" x2="76" y2="90" stroke="#433831" stroke-width="4" stroke-linecap="round"/>
        <circle cx="50" cy="44" r="16" fill="#FFE09E"/>
        <polygon points="36,34 40,20 48,30" fill="#FFD27D"/>
        <polygon points="64,34 60,20 52,30" fill="#FFD27D"/>
        <circle cx="45" cy="42" r="2.2" fill="#433831"/><circle cx="55" cy="42" r="2.2" fill="#433831"/>
        <circle cx="76" cy="22" r="5" fill="#74C0FC"/>
        <path d="M81 22 L81 10 L88 12" fill="none" stroke="#74C0FC" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
  },

  // 下段：びっくり＆ひかり
  {
    id: 'egg_hatch',
    ageGroup: 2,
    title: 'タマゴがパカッ！',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="54" rx="26" ry="34" fill="#FFF1D0" stroke="#E8C284" stroke-width="3"/>
        <path d="M27 52 L39 46 L49 56 L61 45 L73 54" fill="none" stroke="#8C6239" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="38" cy="36" r="4" fill="#FF9AA2"/>
        <circle cx="62" cy="70" r="5" fill="#A5D8FF"/>
      </svg>`,
  },
  {
    id: 'day_night_switch',
    ageGroup: 2,
    title: 'おやすみスイッチ',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 10 A40 40 0 0 0 50 90 Z" fill="#74C0FC"/>
        <path d="M50 10 A40 40 0 0 1 50 90 Z" fill="#1E2547"/>
        <circle cx="32" cy="48" r="12" fill="#FFD43B"/>
        <path d="M68 34 C58 34 52 44 54 54 C56 62 64 66 72 64 C64 60 62 46 68 34 Z" fill="#FFE66D"/>
      </svg>`,
  },
  {
    id: 'fireworks',
    ageGroup: 2,
    title: 'お空の花火',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="80" height="80" rx="20" fill="#151C3D"/>
        <g stroke-linecap="round" stroke-width="3.5">
          <line x1="50" y1="44" x2="50" y2="22" stroke="#FFD166"/>
          <line x1="50" y1="44" x2="68" y2="28" stroke="#FF758F"/>
          <line x1="50" y1="44" x2="72" y2="46" stroke="#74C0FC"/>
          <line x1="50" y1="44" x2="64" y2="64" stroke="#69DB7C"/>
          <line x1="50" y1="44" x2="36" y2="64" stroke="#B197FC"/>
          <line x1="50" y1="44" x2="28" y2="46" stroke="#FF758F"/>
          <line x1="50" y1="44" x2="32" y2="28" stroke="#FFD166"/>
        </g>
        <circle cx="50" cy="44" r="5" fill="#FFFFFF"/>
      </svg>`,
  },
];

/* --------------------------------------------------------------------------
   各ミニゲーム用詳細データ（GAME_CONFIG）
   -------------------------------------------------------------------------- */
const GAME_CONFIG = {
  bubbles: {
    scaleNotes: [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25],
    palette: ['#FF9AA2', '#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5EAD7', '#C7CEEA', '#A0E7E5'],
    /* TODO: 画像・音声差し替え用パス */
    mascotImagePath: null,
    mascotSvg: SVG_ILLUSTRATIONS.bearOpen,
  },

  peekaboo: {
    /* TODO: 画像・音声差し替え用パス */
    waitAudioPath: './audio/peekaboo_wait.mp3',
    animals: [
      {
        id: 'bear',
        name: 'クマさん',
        bgColor: '#FFF1E6',
        speechWait: 'いない いない…',
        speechOpen: 'ばあ！',
        voiceOpen: 'いないいない、ばあ！くまさんだよ',
        svgClosed: SVG_ILLUSTRATIONS.bearClosed,
        svgOpen: SVG_ILLUSTRATIONS.bearOpen,
        imagePath: null,
        audioPath: './audio/peekaboo_bear.mp3',
      },
      {
        id: 'rabbit',
        name: 'ウサギさん',
        bgColor: '#FFEBF0',
        speechWait: 'いない いない…',
        speechOpen: 'ばあ！',
        voiceOpen: 'いないいない、ばあ！うさぎさんだよ',
        svgClosed: SVG_ILLUSTRATIONS.rabbitClosed,
        svgOpen: SVG_ILLUSTRATIONS.rabbitOpen,
        imagePath: null,
        audioPath: './audio/peekaboo_rabbit.mp3',
      },
      {
        id: 'cat',
        name: 'ネコちゃん',
        bgColor: '#FFF6DB',
        speechWait: 'いない いない…',
        speechOpen: 'ばあ！',
        voiceOpen: 'いないいない、ばあ！ねこちゃん、にゃあ！',
        svgClosed: SVG_ILLUSTRATIONS.catClosed,
        svgOpen: SVG_ILLUSTRATIONS.catOpen,
        imagePath: null,
        audioPath: './audio/peekaboo_cat.mp3',
      },
      {
        id: 'panda',
        name: 'パンダさん',
        bgColor: '#EAF7F0',
        speechWait: 'いない いない…',
        speechOpen: 'ばあ！',
        voiceOpen: 'いないいない、ばあ！パンダさんだよ',
        svgClosed: SVG_ILLUSTRATIONS.pandaClosed,
        svgOpen: SVG_ILLUSTRATIONS.pandaOpen,
        imagePath: null,
        audioPath: './audio/peekaboo_panda.mp3',
      },
      {
        id: 'frog',
        name: 'カエルさん',
        bgColor: '#E7F9E9',
        speechWait: 'いない いない…',
        speechOpen: 'ばあ！',
        voiceOpen: 'いないいない、ばあ！かえるさん、けろけろ！',
        svgClosed: SVG_ILLUSTRATIONS.frogClosed,
        svgOpen: SVG_ILLUSTRATIONS.frogOpen,
        imagePath: null,
        audioPath: './audio/peekaboo_frog.mp3',
      },
    ],
  },

  kaleidoscope: {
    chords: [
      [523.25, 659.25, 783.99],
      [587.33, 698.46, 880.0],
      [659.25, 783.99, 987.77],
      [523.25, 783.99, 1046.5],
      [440.0, 659.25, 880.0],
    ],
    colors: ['#FF9EBB', '#FFD6A5', '#FDFFB6', '#CAFFBF', '#9BF6FF', '#BDB2FF'],
    /* TODO: 画像・音声差し替え用パス */
    audioPath: null,
  },

  bathDuck: {
    maxDucks: 9,
    duckColors: [
      { body: '#FFE066', wing: '#FFD43B', beak: '#FF8C42' },
      { body: '#FFF07C', wing: '#FFE066', beak: '#FF922B' },
      { body: '#FFD95A', wing: '#FCC419', beak: '#FF7B54' },
    ],
    /* TODO: 画像・音声差し替え用パス */
    duckImagePath: null,
    splashAudioPath: null,
  },

  rollingBall: {
    ballColors: ['#FF758F', '#FFB703', '#4DABF7', '#52B788', '#B197FC', '#FF8C42'],
    bounceNotes: [392.0, 440.0, 523.25, 587.33, 659.25, 783.99],
    /* TODO: 画像・音声差し替え用パス */
    ballImagePath: null,
    rollAudioPath: null,
  },

  trampoline: {
    // ドレミファソラシドと対応する8匹の動物
    /* TODO: 画像・音声差し替え用パス */
    animals: [
      { id: 'usagi', name: 'ウサギ', note: 'ド', freq: 261.63, color: '#FFFFFF', earColor: '#FFB7C5', noteColor: '#FF6B6B', type: 'rabbit', imagePath: null, audioPath: null },
      { id: 'kuma', name: 'クマ', note: 'レ', freq: 293.66, color: '#F2B88D', earColor: '#FFD3B6', noteColor: '#FFA94D', type: 'bear', imagePath: null, audioPath: null },
      { id: 'neko', name: 'ネコ', note: 'ミ', freq: 329.63, color: '#FFE09E', earColor: '#FFA8B8', noteColor: '#FFD43B', type: 'cat', imagePath: null, audioPath: null },
      { id: 'kaeru', name: 'カエル', note: 'ファ', freq: 349.23, color: '#8ED98C', earColor: '#DCF5C8', noteColor: '#69DB7C', type: 'frog', imagePath: null, audioPath: null },
      { id: 'inu', name: 'イヌ', note: 'ソ', freq: 392.0, color: '#E6AE75', earColor: '#C68B59', noteColor: '#4DABF7', type: 'dog', imagePath: null, audioPath: null },
      { id: 'panda', name: 'パンダ', note: 'ラ', freq: 440.0, color: '#F8F9FA', earColor: '#3D3A4B', noteColor: '#748FFC', type: 'panda', imagePath: null, audioPath: null },
      { id: 'buta', name: 'ブタ', note: 'シ', freq: 493.88, color: '#FFC2D1', earColor: '#FF8FA3', noteColor: '#B197FC', type: 'pig', imagePath: null, audioPath: null },
      { id: 'hiyoko', name: 'ヒヨコ', note: 'ド', freq: 523.25, color: '#FFE066', earColor: '#FF8C42', noteColor: '#FF85C0', type: 'chick', imagePath: null, audioPath: null },
    ],
  },

  eggHatch: {
    eggThemes: [
      { base: '#FFF3D6', spot: '#FFB7C5' },
      { base: '#E9F8FF', spot: '#9BF6FF' },
      { base: '#FDE8F2', spot: '#FFD166' },
      { base: '#E9F9EC', spot: '#8CE0C4' },
    ],
    // 10種類の飛び出すサプライズ
    /* TODO: 画像・音声差し替え用パス */
    surprises: [
      { id: 'chick', label: 'ヒヨコ', speech: 'パカッ！ピヨピヨ、ヒヨコだよ！', svg: SVG_ILLUSTRATIONS.chick, imagePath: null, audioPath: './audio/egg_chick.mp3' },
      { id: 'dinosaur', label: 'きょうりゅう', speech: 'パカッ！ガオー！きょうりゅうだよ！', svg: SVG_ILLUSTRATIONS.dinosaur, imagePath: null, audioPath: './audio/egg_dinosaur.mp3' },
      { id: 'apple', label: 'リンゴ', speech: 'パカッ！あかい リンゴだよ！', svg: SVG_ILLUSTRATIONS.apple, imagePath: null, audioPath: './audio/egg_apple.mp3' },
      { id: 'strawberry', label: 'イチゴ', speech: 'パカッ！あまい イチゴだよ！', svg: SVG_ILLUSTRATIONS.strawberry, imagePath: null, audioPath: './audio/egg_strawberry.mp3' },
      { id: 'rabbit', label: 'ウサギ', speech: 'パカッ！ぴょんぴょん ウサギだよ！', svg: SVG_ILLUSTRATIONS.rabbitOpen, imagePath: null, audioPath: './audio/egg_rabbit.mp3' },
      { id: 'penguin', label: 'ペンギン', speech: 'パカッ！よちよち ペンギンだよ！', svg: SVG_ILLUSTRATIONS.penguin, imagePath: null, audioPath: './audio/egg_penguin.mp3' },
      { id: 'turtle', label: 'カメ', speech: 'パカッ！のんびり カメさんだよ！', svg: SVG_ILLUSTRATIONS.turtle, imagePath: null, audioPath: './audio/egg_turtle.mp3' },
      { id: 'banana', label: 'バナナ', speech: 'パカッ！きいろい バナナだよ！', svg: SVG_ILLUSTRATIONS.banana, imagePath: null, audioPath: './audio/egg_banana.mp3' },
      { id: 'pig', label: 'ブタ', speech: 'パカッ！ぶーぶー ブタさんだよ！', svg: SVG_ILLUSTRATIONS.pig, imagePath: null, audioPath: './audio/egg_pig.mp3' },
      { id: 'rocket', label: 'ロケット', speech: 'パカッ！しゅっぱつ！ロケットだよ！', svg: SVG_ILLUSTRATIONS.rocket, imagePath: null, audioPath: './audio/egg_rocket.mp3' },
    ],
  },

  dayNight: {
    // 昼と夜それぞれ4パターンずつ
    /* TODO: 画像・音声差し替え用パス */
    dayPatterns: [
      { id: 'day_sun', label: 'あさ！おひさま ニコニコ', bg: 'linear-gradient(180deg, #4CC9F0 0%, #90E0EF 100%)', svg: SVG_ILLUSTRATIONS.daySunClouds, imagePath: null, audioPath: null },
      { id: 'day_rainbow', label: 'おひる！きれいな にじ', bg: 'linear-gradient(180deg, #38BDF8 0%, #BAE6FD 100%)', svg: SVG_ILLUSTRATIONS.dayRainbow, imagePath: null, audioPath: null },
      { id: 'day_flower', label: 'ちょうちょと おはなばたけ', bg: 'linear-gradient(180deg, #56CFE1 0%, #B8F2E6 100%)', svg: SVG_ILLUSTRATIONS.dayButterflies, imagePath: null, audioPath: null },
      { id: 'day_balloon', label: 'あおぞらと ききゅう', bg: 'linear-gradient(180deg, #4895EF 0%, #A9DEF9 100%)', svg: SVG_ILLUSTRATIONS.dayBalloon, imagePath: null, audioPath: null },
    ],
    nightPatterns: [
      { id: 'night_crescent', label: 'よる！キラキラ ほしぞら', bg: 'linear-gradient(180deg, #0D132B 0%, #1B2347 100%)', svg: SVG_ILLUSTRATIONS.nightCrescent, imagePath: null, audioPath: null },
      { id: 'night_sleep', label: 'おやすみ おつきさま', bg: 'linear-gradient(180deg, #161B38 0%, #272F5C 100%)', svg: SVG_ILLUSTRATIONS.nightSleepMoon, imagePath: null, audioPath: null },
      { id: 'night_shooting', label: 'ながれぼしの よる', bg: 'linear-gradient(180deg, #10102D 0%, #252054 100%)', svg: SVG_ILLUSTRATIONS.nightShootingStars, imagePath: null, audioPath: null },
      { id: 'night_planet', label: 'おほしさま いっぱい', bg: 'linear-gradient(180deg, #0B1224 0%, #1D294D 100%)', svg: SVG_ILLUSTRATIONS.nightPlanet, imagePath: null, audioPath: null },
    ],
  },

  fireworks: {
    shapes: ['star', 'heart', 'burst'],
    palette: ['#FF758F', '#FFD166', '#74C0FC', '#69DB7C', '#B197FC', '#FF9F68', '#9BF6FF'],
    /* TODO: 画像・音声差し替え用パス */
    audioPath: null,
  },

  continuousPlay: {
    gameCount: 5,
    durationPerGameMs: 120000, // 2分ずつ
    holdToReturnMs: 2000,      // 2秒長押し
    transitionMs: 380,
    endTitle: 'あそんでくれてありがとう！',
    endSpeech: 'あそんでくれてありがとう！',
    endBearSvg: SVG_ILLUSTRATIONS.bearOpen,
    /* TODO: 画像・音声差し替え用パス */
    endBearImagePath: null,
    endAudioPath: './audio/complete_thanks.mp3',
  },
};

/* ==========================================================================
   2. 永続ストレージ管理 (localStorage)
   ========================================================================== */
const StorageManager = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { isMuted: APP_SETTINGS_DEFAULTS.isMuted, playCounts: {} };
      const parsed = JSON.parse(raw);
      return {
        isMuted: Boolean(parsed.isMuted),
        playCounts: parsed.playCounts && typeof parsed.playCounts === 'object' ? parsed.playCounts : {},
      };
    } catch {
      return { isMuted: APP_SETTINGS_DEFAULTS.isMuted, playCounts: {} };
    }
  },
  save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota / private mode safe ignore
    }
  },
};

let appState = StorageManager.load();

/* ==========================================================================
   3. オンメモリ Web Audio & Web Speech エンジン（リアル効果音合成対応）
   ========================================================================== */
const AudioEngine = (() => {
  let ctx = null;
  let noiseBuffer = null;
  let jaVoice = null;
  let rawPreloaded = false;
  let decodeStarted = false;
  let silentUnlocked = false;
  let activeBufferSource = null;
  let activeHtmlAudio = null;
  let activeVoiceFinish = null;
  const rawBufferCache = new Map();
  const decodedCache = new Map();
  const pendingFetches = new Map();

  function ensureContext() {
    if (appState.isMuted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      ctx.resume().catch(() => {});
    }
    if (!silentUnlocked && ctx) {
      try {
        const silentBuf = ctx.createBuffer(1, 1, 22050);
        const silentSrc = ctx.createBufferSource();
        silentSrc.buffer = silentBuf;
        silentSrc.connect(ctx.destination);
        silentSrc.start(0);
        silentUnlocked = true;
      } catch {
        // ignore if not yet allowed
      }
    }
    if (!noiseBuffer && ctx) {
      const len = ctx.sampleRate;
      noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return ctx;
  }

  async function loadVoiceArrayBuffer(url) {
    if (!url) return null;
    if (rawBufferCache.has(url)) return rawBufferCache.get(url);
    if (pendingFetches.has(url)) return pendingFetches.get(url);
    const task = fetch(url, { cache: 'no-store' })
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => {
        if (buf) rawBufferCache.set(url, buf);
        pendingFetches.delete(url);
        return buf;
      })
      .catch(() => {
        pendingFetches.delete(url);
        return null;
      });
    pendingFetches.set(url, task);
    return task;
  }

  async function getDecodedVoiceBuffer(url) {
    if (!url) return null;
    if (decodedCache.has(url)) return decodedCache.get(url);
    const audio = ensureContext();
    if (!audio) return null;
    const raw = await loadVoiceArrayBuffer(url);
    if (!raw) return null;
    try {
      const decoded = await audio.decodeAudioData(raw.slice(0));
      decodedCache.set(url, decoded);
      return decoded;
    } catch {
      return null;
    }
  }

  function collectVoiceUrls() {
    const urls = new Set();
    if (GAME_CONFIG.peekaboo.waitAudioPath) urls.add(GAME_CONFIG.peekaboo.waitAudioPath);
    GAME_CONFIG.peekaboo.animals.forEach((a) => {
      if (a.audioPath) urls.add(a.audioPath);
    });
    GAME_CONFIG.eggHatch.surprises.forEach((s) => {
      if (s.audioPath) urls.add(s.audioPath);
    });
    if (GAME_CONFIG.continuousPlay.endAudioPath) urls.add(GAME_CONFIG.continuousPlay.endAudioPath);
    return [...urls];
  }

  function preloadAllVoices() {
    const urls = collectVoiceUrls();
    if (!rawPreloaded) {
      rawPreloaded = true;
      urls.forEach((url) => {
        loadVoiceArrayBuffer(url).then(() => {
          if (ctx) getDecodedVoiceBuffer(url).catch(() => {});
        });
      });
    }
    if (ctx && !decodeStarted) {
      decodeStarted = true;
      urls.forEach((url) => {
        getDecodedVoiceBuffer(url).catch(() => {});
      });
    }
  }

  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return;
    jaVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ja')) || null;
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function playTone(freq, duration = 0.35, type = 'sine', volume = 0.22, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playGlide(startFreq, endFreq, duration = 0.3, type = 'sine', volume = 0.22, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playFilteredNoise({ filterType = 'bandpass', freq = 1000, Q = 1.2, duration = 0.16, volume = 0.2, delay = 0 }) {
    const audio = ensureContext();
    if (!audio || !noiseBuffer) return;
    const now = audio.currentTime + delay;
    const src = audio.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = audio.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(freq, now);
    filter.Q.setValueAtTime(Q, now);

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  function stopActiveVoice() {
    if (activeVoiceFinish) {
      const fn = activeVoiceFinish;
      activeVoiceFinish = null;
      fn(false);
    }
    if (activeBufferSource) {
      try {
        activeBufferSource.onended = null;
        activeBufferSource.stop();
      } catch {
        // ignore
      }
      activeBufferSource = null;
    }
    if (activeHtmlAudio) {
      try {
        activeHtmlAudio.onended = null;
        activeHtmlAudio.onerror = null;
        activeHtmlAudio.pause();
        activeHtmlAudio.currentTime = 0;
      } catch {
        // ignore
      }
      activeHtmlAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  function speakFallback(text, { pitch = 1.18, rate = 0.96 } = {}, onDone = null) {
    if (appState.isMuted || !text || !('speechSynthesis' in window)) {
      if (onDone) onDone(false);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ja-JP';
      if (jaVoice) utter.voice = jaVoice;
      utter.pitch = pitch;
      utter.rate = rate;
      utter.volume = 0.95;
      let finished = false;
      const finishUtter = () => {
        if (finished) return;
        finished = true;
        clearTimeout(safetyTimer);
        if (onDone) onDone(true);
      };
      const safetyTimer = setTimeout(
        finishUtter,
        Math.max(1600, Math.min(6000, text.length * 180))
      );
      utter.onend = finishUtter;
      utter.onerror = finishUtter;
      window.speechSynthesis.speak(utter);
    } catch {
      if (onDone) onDone(false);
    }
  }

  let voicePlaySeq = 0;

  return {
    unlock() {
      ensureContext();
      preloadAllVoices();
    },

    preloadAllVoices,

    stopSpeech() {
      voicePlaySeq += 1;
      stopActiveVoice();
    },

    speak(text, { pitch = 1.18, rate = 0.96, interrupt = true } = {}) {
      if (appState.isMuted) return;
      if (interrupt) stopActiveVoice();
      speakFallback(text, { pitch, rate });
    },

    playVoice(audioPath, fallbackText, { pitch = 1.18, rate = 0.96, interrupt = true, delayMs = 0 } = {}) {
      if (appState.isMuted) return Promise.resolve(false);
      const mySeq = ++voicePlaySeq;
      if (interrupt) stopActiveVoice();

      const audio = ensureContext();
      const decodePromise = audioPath ? getDecodedVoiceBuffer(audioPath) : Promise.resolve(null);

      return new Promise((resolve) => {
        let settled = false;
        const finish = (played = true) => {
          if (settled) return;
          settled = true;
          if (activeVoiceFinish === finish) activeVoiceFinish = null;
          resolve(played);
        };
        activeVoiceFinish = finish;

        (async () => {
          if (delayMs > 0) {
            await new Promise((r) => setTimeout(r, delayMs));
            if (appState.isMuted || mySeq !== voicePlaySeq) {
              finish(false);
              return;
            }
          }

          if (!audioPath) {
            speakFallback(fallbackText, { pitch, rate }, finish);
            return;
          }

          if (audio) {
            if (audio.state !== 'running') {
              await Promise.race([
                audio.resume().catch(() => {}),
                new Promise((r) => setTimeout(r, 150)),
              ]);
              if (appState.isMuted || mySeq !== voicePlaySeq) {
                finish(false);
                return;
              }
            }
            const decoded = decodedCache.get(audioPath) || (await decodePromise);
            if (appState.isMuted || mySeq !== voicePlaySeq) {
              finish(false);
              return;
            }
            if (decoded && audio.state === 'running') {
              const src = audio.createBufferSource();
              src.buffer = decoded;
              const gain = audio.createGain();
              gain.gain.value = 1.0;
              src.connect(gain);
              gain.connect(audio.destination);
              const safetyMs = Math.max(400, Math.ceil(decoded.duration * 1000) + 250);
              const safetyTimer = setTimeout(() => {
                if (activeBufferSource === src) activeBufferSource = null;
                finish(true);
              }, safetyMs);
              src.onended = () => {
                clearTimeout(safetyTimer);
                if (activeBufferSource === src) activeBufferSource = null;
                finish(true);
              };
              activeBufferSource = src;
              src.start(0);
              return;
            }
          }

          try {
            const el = new Audio(audioPath);
            el.volume = 1.0;
            activeHtmlAudio = el;
            let safetyTimer = 0;
            const cleanupEl = () => {
              clearTimeout(safetyTimer);
              el.onended = null;
              el.onerror = null;
              if (activeHtmlAudio === el) activeHtmlAudio = null;
              finish(true);
            };
            el.onended = cleanupEl;
            el.onerror = () => {
              clearTimeout(safetyTimer);
              if (activeHtmlAudio === el) activeHtmlAudio = null;
              if (mySeq === voicePlaySeq && !appState.isMuted) {
                speakFallback(fallbackText, { pitch, rate }, finish);
              } else {
                finish(false);
              }
            };
            safetyTimer = setTimeout(cleanupEl, 6000);
            await el.play();
          } catch {
            if (mySeq === voicePlaySeq && !appState.isMuted) {
              speakFallback(fallbackText, { pitch, rate }, finish);
            } else {
              finish(false);
            }
          }
        })();
      });
    },

    playBell(freq) {
      playTone(freq, 0.45, 'sine', 0.22);
      playTone(freq * 2, 0.25, 'triangle', 0.08);
    },

    playOrgel(freqs) {
      freqs.forEach((f, i) => {
        playTone(f, 0.65, 'sine', 0.14, i * 0.045);
      });
    },

    playPeekabooPop() {
      playGlide(392, 784, 0.16, 'sine', 0.22, 0);
      playTone(1046.5, 0.32, 'triangle', 0.16, 0.12);
    },

    // チャプン！リアルな水しぶき＆水滴共鳴音
    playWaterSplash() {
      playGlide(190, 640, 0.085, 'sine', 0.28, 0);
      playGlide(290, 760, 0.07, 'sine', 0.14, 0.045);
      playFilteredNoise({ filterType: 'bandpass', freq: 1150, Q: 1.3, duration: 0.18, volume: 0.24, delay: 0.005 });
    },

    playDuckSqueak() {
      playGlide(920, 1240, 0.06, 'triangle', 0.14, 0);
      playGlide(1240, 860, 0.07, 'triangle', 0.12, 0.055);
    },

    // コロコロ転がるボールの音
    playBallPop() {
      playGlide(260, 560, 0.09, 'sine', 0.22, 0);
    },

    playBallRollTick(pitchFactor = 1) {
      playTone(340 * pitchFactor, 0.045, 'triangle', 0.075, 0);
    },

    playBallBounce(freq) {
      playTone(freq, 0.22, 'sine', 0.16, 0);
      playTone(freq * 2, 0.12, 'triangle', 0.05, 0);
    },

    // トランポリンのジャンプ＆ハープ木琴音階
    playTrampolineJump() {
      playGlide(170, 330, 0.11, 'sine', 0.12, 0);
    },

    playHarpXylophone(freq) {
      // 木琴アタック + ハープ余韻
      playTone(freq * 2, 0.08, 'triangle', 0.11, 0);
      playTone(freq, 0.58, 'sine', 0.24, 0);
      playTone(freq * 1.5, 0.32, 'sine', 0.045, 0.02);
    },

    // タマゴの殻が割れるリアルなピキピキ・ビキビキ音
    playEggCrack(stage = 1) {
      const snaps = stage === 1 ? 4 : 7;
      for (let i = 0; i < snaps; i += 1) {
        const delay = i * (0.022 + Math.random() * 0.018);
        playFilteredNoise({
          filterType: 'highpass',
          freq: 2600 + Math.random() * 2200,
          Q: 1.5,
          duration: 0.018,
          volume: 0.24 + Math.random() * 0.1,
          delay,
        });
        playGlide(2200 + Math.random() * 700, 950, 0.024, 'triangle', 0.12, delay);
      }
    },

    playEggHatch() {
      playFilteredNoise({ filterType: 'bandpass', freq: 2400, Q: 1.2, duration: 0.06, volume: 0.28, delay: 0 });
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => playTone(n, 0.3, 'triangle', 0.18, 0.04 + i * 0.075));
    },

    // おやすみ電気スイッチ：パチッ + 鳥のさえずり / オルゴール
    playLightSwitch() {
      playFilteredNoise({ filterType: 'bandpass', freq: 2200, Q: 1.8, duration: 0.018, volume: 0.25, delay: 0 });
      playGlide(180, 70, 0.03, 'triangle', 0.18, 0);
    },

    playBirdChirps() {
      const chirps = [
        [2100, 3100, 0.07, 0.06],
        [2400, 3400, 0.07, 0.16],
        [2900, 2100, 0.09, 0.28],
        [2200, 3300, 0.08, 0.42],
        [2600, 3500, 0.11, 0.54],
      ];
      chirps.forEach(([s, e, d, delay]) => {
        playGlide(s, e, d, 'sine', 0.13, delay);
      });
    },

    playLullabyOrgel() {
      const lullaby = [783.99, 659.25, 783.99, 587.33, 523.25];
      lullaby.forEach((f, i) => {
        playTone(f, 0.72, 'sine', 0.14, 0.08 + i * 0.24);
      });
    },

    // 打ち上げ花火：ヒューッ…ドン！パラパラ
    playFireworkLaunch(riseSec = 0.7) {
      playGlide(340, 1180, riseSec, 'sine', 0.1, 0);
      playFilteredNoise({ filterType: 'bandpass', freq: 1400, Q: 2.2, duration: riseSec * 0.85, volume: 0.08, delay: 0 });
    },

    playFireworkBurst() {
      playGlide(120, 32, 0.42, 'sine', 0.38, 0);
      playFilteredNoise({ filterType: 'lowpass', freq: 480, Q: 0.9, duration: 0.38, volume: 0.32, delay: 0 });
      for (let i = 0; i < 6; i += 1) {
        playTone(1800 + Math.random() * 2000, 0.09, 'sine', 0.07, 0.14 + i * 0.055);
      }
    },
  };
})();

/* ==========================================================================
   4. ミニゲーム実装モジュール（全9種：0〜1歳向け）
   ========================================================================== */

// --------------------------------------------------------------------------
// Game 1: どこでもシャボン玉＆音遊び
// --------------------------------------------------------------------------
function mountBubblesGame(stage) {
  stage.innerHTML = `
    <div class="stage-bubbles">
      <canvas class="bubbles-canvas"></canvas>
      <div class="bubbles-mascot">${GAME_CONFIG.bubbles.mascotSvg}</div>
    </div>
  `;

  const container = stage.querySelector('.stage-bubbles');
  const canvas = stage.querySelector('.bubbles-canvas');
  const ctx = canvas.getContext('2d');
  const mascot = stage.querySelector('.bubbles-mascot');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let noteIndex = 0;
  let jumpTimer = null;
  const particles = [];

  function resize() {
    const rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function spawnBurst(x, y, playAudio = true) {
    if (playAudio) {
      const notes = GAME_CONFIG.bubbles.scaleNotes;
      AudioEngine.playBell(notes[noteIndex % notes.length]);
      noteIndex += 1;

      mascot.classList.add('is-jumping');
      clearTimeout(jumpTimer);
      jumpTimer = setTimeout(() => mascot.classList.remove('is-jumping'), 210);
    }

    const palette = GAME_CONFIG.bubbles.palette;
    for (let i = 0; i < 8; i += 1) {
      const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
      const speed = 1.6 + Math.random() * 3.8;
      particles.push({
        kind: i % 3 === 0 ? 'star' : 'bubble',
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: 12 + Math.random() * 24,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 0.95,
        decay: 0.013 + Math.random() * 0.008,
        rot: Math.random() * Math.PI,
      });
    }
  }

  for (let i = 0; i < 5; i += 1) {
    particles.push({
      kind: 'bubble',
      x: Math.random() * (width || 360),
      y: Math.random() * (height || 640),
      vx: (Math.random() - 0.5) * 0.6,
      vy: -0.7 - Math.random() * 0.7,
      r: 22 + Math.random() * 20,
      color: GAME_CONFIG.bubbles.palette[i % GAME_CONFIG.bubbles.palette.length],
      alpha: 0.85,
      decay: 0.003,
      rot: 0,
    });
  }

  const onPointerDown = (e) => {
    AudioEngine.unlock();
    const rect = canvas.getBoundingClientRect();
    spawnBurst(e.clientX - rect.left, e.clientY - rect.top, true);
  };
  canvas.addEventListener('pointerdown', onPointerDown);

  let rafId = 0;
  function drawStar(cx, cy, r, rot, color, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 5; i += 1) {
      const a1 = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const a2 = a1 + Math.PI / 5;
      ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
      ctx.lineTo(Math.cos(a2) * (r * 0.45), Math.sin(a2) * (r * 0.45));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy -= 0.03;
      p.alpha -= p.decay;
      p.rot += 0.04;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      if (p.kind === 'star') {
        drawStar(p.x, p.y, p.r * 0.65, p.rot, p.color, p.alpha);
      } else {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = 'rgba(255,255,255,0.7)';
        ctx.beginPath();
        ctx.ellipse(p.x - p.r * 0.34, p.y - p.r * 0.34, p.r * 0.26, p.r * 0.14, -Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    clearTimeout(jumpTimer);
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('pointerdown', onPointerDown);
  };
}

// --------------------------------------------------------------------------
// Game 2: いないいないばあ！
// --------------------------------------------------------------------------
function mountPeekabooGame(stage) {
  const animals = GAME_CONFIG.peekaboo.animals;
  let animalIdx = 0;
  let isOpen = false;
  let isVoiceLocked = false;
  let unmounted = false;
  let lockedUntil = 0;
  let boingTimer = 0;
  let muteCooldownTimer = 0;

  stage.innerHTML = `
    <div class="stage-peekaboo">
      <div class="peekaboo-sparkles" aria-hidden="true">
        <span class="peekaboo-sparkle peekaboo-sparkle--1">★</span>
        <span class="peekaboo-sparkle peekaboo-sparkle--2">♥</span>
        <span class="peekaboo-sparkle peekaboo-sparkle--3">✦</span>
        <span class="peekaboo-sparkle peekaboo-sparkle--4">★</span>
      </div>
      <div class="peekaboo-character-wrap">
        <div class="peekaboo-character-inner"></div>
      </div>
      <div class="peekaboo-speech"></div>
      <div class="peekaboo-burst-layer" aria-hidden="true"></div>
    </div>
  `;

  const wrap = stage.querySelector('.stage-peekaboo');
  const charBox = stage.querySelector('.peekaboo-character-wrap');
  const charInner = stage.querySelector('.peekaboo-character-inner');
  const speechBox = stage.querySelector('.peekaboo-speech');
  const burstLayer = stage.querySelector('.peekaboo-burst-layer');

  function syncVoiceClasses() {
    wrap.classList.toggle('is-talking', isVoiceLocked && isOpen);
    wrap.classList.toggle('is-waiting-voice', isVoiceLocked && !isOpen);
    charBox.classList.toggle('is-talking', isVoiceLocked && isOpen);
    charBox.classList.toggle('is-waiting-voice', isVoiceLocked && !isOpen);
  }

  function render() {
    const animal = animals[animalIdx];
    wrap.style.backgroundColor = animal.bgColor;
    charInner.innerHTML = isOpen ? animal.svgOpen : animal.svgClosed;
    charBox.classList.toggle('is-open', isOpen);
    speechBox.textContent = isOpen ? animal.speechOpen : animal.speechWait;
    syncVoiceClasses();
  }
  render();

  function spawnTapSparkle(clientX, clientY) {
    const rect = wrap.getBoundingClientRect();
    const x = typeof clientX === 'number' && clientX > 0 ? clientX - rect.left : rect.width / 2;
    const y = typeof clientY === 'number' && clientY > 0 ? clientY - rect.top : rect.height * 0.45;
    const icons = ['★', '♥', '✦', '♪'];
    const colors = ['#FF758F', '#FFD166', '#74C0FC', '#69DB7C', '#B197FC'];
    for (let i = 0; i < 6; i += 1) {
      const el = document.createElement('span');
      el.className = 'peekaboo-burst-star';
      el.textContent = icons[i % icons.length];
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.color = colors[i % colors.length];
      const angle = (Math.PI * 2 * i) / 6 + (Math.random() - 0.5) * 0.4;
      const dist = 38 + Math.random() * 44;
      el.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--ty', `${Math.sin(angle) * dist - 14}px`);
      burstLayer.appendChild(el);
      setTimeout(() => el.remove(), 650);
    }
  }

  function triggerTapBoing(e) {
    charInner.classList.remove('is-tap-boing');
    void charInner.offsetWidth;
    charInner.classList.add('is-tap-boing');
    clearTimeout(boingTimer);
    boingTimer = setTimeout(() => charInner.classList.remove('is-tap-boing'), 380);
    spawnTapSparkle(e?.clientX, e?.clientY);
  }

  const onTap = async (e) => {
    AudioEngine.unlock();
    if (isVoiceLocked) {
      triggerTapBoing(e);
      return;
    }

    const now = performance.now();
    if (now < lockedUntil) return;
    lockedUntil = now + 380;

    isVoiceLocked = true;
    let played = false;

    if (!isOpen) {
      isOpen = true;
      render();
      AudioEngine.playPeekabooPop();
      played = await AudioEngine.playVoice(animals[animalIdx].audioPath, animals[animalIdx].voiceOpen, {
        pitch: 1.25,
        rate: 0.95,
        delayMs: 120,
      });
    } else {
      isOpen = false;
      animalIdx = (animalIdx + 1) % animals.length;
      render();
      AudioEngine.playBell(523.25);
      played = await AudioEngine.playVoice(GAME_CONFIG.peekaboo.waitAudioPath, 'いないいない…', {
        pitch: 1.15,
        rate: 0.9,
        delayMs: 80,
      });
    }

    if (unmounted) return;
    if (!played) {
      clearTimeout(muteCooldownTimer);
      await new Promise((r) => {
        muteCooldownTimer = setTimeout(r, 420);
      });
      if (unmounted) return;
    }
    isVoiceLocked = false;
    syncVoiceClasses();
  };

  wrap.addEventListener('pointerdown', onTap);

  return () => {
    unmounted = true;
    clearTimeout(boingTimer);
    clearTimeout(muteCooldownTimer);
    wrap.removeEventListener('pointerdown', onTap);
    AudioEngine.stopSpeech();
  };
}

// --------------------------------------------------------------------------
// Game 3: おととひかりの万華鏡
// --------------------------------------------------------------------------
function mountKaleidoscopeGame(stage) {
  stage.innerHTML = `
    <div class="stage-kaleidoscope">
      <canvas class="kaleidoscope-canvas"></canvas>
    </div>
  `;

  const container = stage.querySelector('.stage-kaleidoscope');
  const canvas = stage.querySelector('.kaleidoscope-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let lastSoundTime = 0;
  const activePointers = new Map();
  const ripples = [];
  const motes = [];

  function resize() {
    const rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function emitKaleidoscope(x, y, playAudio) {
    const colors = GAME_CONFIG.kaleidoscope.colors;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const cx = width / 2;
    const cy = height / 2;
    const dx = x - cx;
    const dy = y - cy;
    const baseAngle = Math.atan2(dy, dx);
    const dist = Math.hypot(dx, dy);
    const folds = 6;

    for (let f = 0; f < folds; f += 1) {
      const theta = baseAngle + (Math.PI * 2 * f) / folds;
      const sx = cx + Math.cos(theta) * dist;
      const sy = cy + Math.sin(theta) * dist;

      ripples.push({ x: sx, y: sy, r: 8, maxR: 72, color, alpha: 0.75 });
      for (let k = 0; k < 2; k += 1) {
        const a = Math.random() * Math.PI * 2;
        const sp = 0.8 + Math.random() * 2.2;
        motes.push({
          x: sx,
          y: sy,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          r: 4 + Math.random() * 6,
          color,
          alpha: 0.95,
        });
      }
    }

    const now = performance.now();
    if (playAudio && now - lastSoundTime > 150) {
      lastSoundTime = now;
      const chords = GAME_CONFIG.kaleidoscope.chords;
      const chord = chords[Math.floor(Math.random() * chords.length)];
      AudioEngine.playOrgel(chord);
    }
  }

  const onDown = (e) => {
    AudioEngine.unlock();
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    activePointers.set(e.pointerId, { x, y });
    emitKaleidoscope(x, y, true);
  };

  const onMove = (e) => {
    if (!activePointers.has(e.pointerId)) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const prev = activePointers.get(e.pointerId);
    if (Math.hypot(x - prev.x, y - prev.y) > 22) {
      activePointers.set(e.pointerId, { x, y });
      emitKaleidoscope(x, y, true);
    }
  };

  const onUp = (e) => activePointers.delete(e.pointerId);

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  let rafId = 0;
  function loop() {
    ctx.fillStyle = 'rgba(26, 31, 59, 0.16)';
    ctx.fillRect(0, 0, width, height);

    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const rp = ripples[i];
      rp.r += 2.2;
      rp.alpha -= 0.018;
      if (rp.alpha <= 0 || rp.r > rp.maxR) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = rp.alpha;
      ctx.strokeStyle = rp.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (let i = motes.length - 1; i >= 0; i -= 1) {
      const m = motes[i];
      m.x += m.vx;
      m.y += m.vy;
      m.alpha -= 0.02;
      if (m.alpha <= 0) {
        motes.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = m.alpha;
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('pointercancel', onUp);
  };
}

// --------------------------------------------------------------------------
// Game 4: おふろでアヒルちゃんプカプカ
// --------------------------------------------------------------------------
function mountBathDuckGame(stage) {
  stage.innerHTML = `
    <div class="stage-bath">
      <canvas class="bath-canvas"></canvas>
    </div>
  `;

  const container = stage.querySelector('.stage-bath');
  const canvas = stage.querySelector('.bath-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let elapsed = 0;

  const ducks = [];
  const ripples = [];
  const droplets = [];
  const foamBubbles = [];

  function resize() {
    const rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // お風呂のふわふわ泡
  for (let i = 0; i < 16; i += 1) {
    foamBubbles.push({
      x: Math.random() * (width || 400),
      y: Math.random() * (height || 700),
      r: 8 + Math.random() * 14,
      vy: -0.3 - Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
    });
  }

  function addRipple(x, y, maxR = 95) {
    ripples.push({ x, y, r: 10, maxR, alpha: 0.8 });
    ripples.push({ x, y, r: 4, maxR: maxR * 0.68, alpha: 0.65 });
  }

  function addSplash(x, y) {
    for (let i = 0; i < 12; i += 1) {
      const angle = -Math.PI + Math.random() * Math.PI;
      const speed = 2.4 + Math.random() * 4.2;
      droplets.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        r: 4 + Math.random() * 5,
        alpha: 0.95,
      });
    }
  }

  function spawnDuck(x, y) {
    const theme = GAME_CONFIG.bathDuck.duckColors[ducks.length % GAME_CONFIG.bathDuck.duckColors.length];
    if (ducks.length >= GAME_CONFIG.bathDuck.maxDucks) {
      ducks.shift();
    }
    ducks.push({
      x,
      y,
      baseY: y,
      vx: (Math.random() - 0.5) * 0.55,
      scale: 0,
      vyPop: -4.5,
      offsetY: 22,
      phase: Math.random() * Math.PI * 2,
      dir: Math.random() > 0.5 ? 1 : -1,
      theme,
    });
  }

  // 最初の1羽を中央に浮かべておく
  spawnDuck((width || 360) * 0.5, (height || 640) * 0.52);

  const onDown = (e) => {
    AudioEngine.unlock();
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 既存のアヒルをタップしたらピョコンと跳ねて鳴く
    let hitDuck = null;
    for (let i = ducks.length - 1; i >= 0; i -= 1) {
      if (Math.hypot(ducks[i].x - x, ducks[i].y - y) < 52) {
        hitDuck = ducks[i];
        break;
      }
    }

    addRipple(x, y, 110);
    addSplash(x, y);
    AudioEngine.playWaterSplash();

    if (hitDuck) {
      hitDuck.vyPop = -6.5;
      hitDuck.vx = (Math.random() - 0.5) * 1.6;
      AudioEngine.playDuckSqueak();
    } else {
      spawnDuck(x, y);
    }
  };
  canvas.addEventListener('pointerdown', onDown);

  function drawDuck(d) {
    const bobY = Math.sin(elapsed * 0.05 + d.phase) * 5;
    const tilt = Math.sin(elapsed * 0.045 + d.phase) * 0.12;
    const s = d.scale;

    ctx.save();
    ctx.translate(d.x, d.y + bobY + d.offsetY);
    ctx.scale(d.dir * s, s);
    ctx.rotate(tilt);

    // 水面の白い波輪
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 20, 34, 9, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 体
    ctx.fillStyle = d.theme.body;
    ctx.beginPath();
    ctx.ellipse(0, 8, 30, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // しっぽ
    ctx.beginPath();
    ctx.moveTo(-24, 2);
    ctx.lineTo(-37, -10);
    ctx.lineTo(-18, -4);
    ctx.closePath();
    ctx.fill();

    // 羽
    ctx.fillStyle = d.theme.wing;
    ctx.beginPath();
    ctx.ellipse(-4, 9, 14, 9, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // 頭
    ctx.fillStyle = d.theme.body;
    ctx.beginPath();
    ctx.arc(14, -14, 17, 0, Math.PI * 2);
    ctx.fill();

    // くちばし
    ctx.fillStyle = d.theme.beak;
    ctx.beginPath();
    ctx.ellipse(30, -12, 10, 5.5, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // 目とほっぺ
    ctx.fillStyle = '#433831';
    ctx.beginPath();
    ctx.arc(19, -18, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(18, -19, 1.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 135, 135, 0.55)';
    ctx.beginPath();
    ctx.ellipse(14, -10, 5, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  let rafId = 0;
  function loop() {
    elapsed += 1;
    ctx.clearRect(0, 0, width, height);

    // ゆらゆら水面の光の筋
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 4;
    for (let row = 0; row < 4; row += 1) {
      const yBase = height * (0.22 + row * 0.22);
      ctx.beginPath();
      for (let x = 0; x <= width; x += 28) {
        const wy = yBase + Math.sin(x * 0.02 + elapsed * 0.03 + row) * 6;
        if (x === 0) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
    ctx.restore();

    // 背景の泡
    for (const fb of foamBubbles) {
      fb.y += fb.vy;
      fb.x += Math.sin(elapsed * 0.02 + fb.phase) * 0.25;
      if (fb.y < -20) {
        fb.y = height + 20;
        fb.x = Math.random() * width;
      }
      ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.beginPath();
      ctx.arc(fb.x, fb.y, fb.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 波紋
    for (let i = ripples.length - 1; i >= 0; i -= 1) {
      const rp = ripples[i];
      rp.r += 2.2;
      rp.alpha -= 0.016;
      if (rp.alpha <= 0 || rp.r > rp.maxR) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = rp.alpha;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y + 12, rp.r, rp.r * 0.45, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // アヒルちゃん更新・描画
    ducks.sort((a, b) => a.y - b.y);
    for (const d of ducks) {
      d.scale += (1 - d.scale) * 0.16;
      d.x += d.vx;
      d.vx *= 0.992;
      if (d.x < 46) { d.x = 46; d.vx = Math.abs(d.vx) + 0.3; d.dir = 1; }
      if (d.x > width - 46) { d.x = width - 46; d.vx = -(Math.abs(d.vx) + 0.3); d.dir = -1; }

      d.offsetY += d.vyPop;
      d.vyPop += 0.42;
      if (d.offsetY > 0) {
        d.offsetY = 0;
        d.vyPop = 0;
      }
      drawDuck(d);
    }

    // 水しぶき
    for (let i = droplets.length - 1; i >= 0; i -= 1) {
      const dr = droplets[i];
      dr.x += dr.vx;
      dr.y += dr.vy;
      dr.vy += 0.28;
      dr.alpha -= 0.024;
      if (dr.alpha <= 0) {
        droplets.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = dr.alpha;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(dr.x, dr.y, dr.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('pointerdown', onDown);
  };
}

// --------------------------------------------------------------------------
// Game 5: コロコロ転がるボールの坂道
// --------------------------------------------------------------------------
function mountRollingBallGame(stage) {
  stage.innerHTML = `
    <div class="stage-rolling">
      <canvas class="rolling-canvas"></canvas>
    </div>
  `;

  const container = stage.querySelector('.stage-rolling');
  const canvas = stage.querySelector('.rolling-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let ramps = [];
  const balls = [];
  let bounceNoteIdx = 0;

  function buildRamps() {
    const padX = Math.max(24, width * 0.08);
    const usableW = width - padX * 2;
    ramps = [
      { x1: padX, y1: height * 0.24, x2: padX + usableW * 0.86, y2: height * 0.34, color: '#F4A261' },
      { x1: width - padX, y1: height * 0.45, x2: padX + usableW * 0.14, y2: height * 0.56, color: '#E9C46A' },
      { x1: padX, y1: height * 0.67, x2: padX + usableW * 0.86, y2: height * 0.78, color: '#8CE0C4' },
      { x1: width - padX, y1: height * 0.87, x2: padX, y2: height * 0.94, color: '#A5D8FF' },
    ];
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildRamps();
  }
  resize();
  window.addEventListener('resize', resize);

  function spawnBall(x, y) {
    const colors = GAME_CONFIG.rollingBall.ballColors;
    const color = colors[Math.floor(Math.random() * colors.length)];
    if (balls.length >= 16) balls.shift();
    balls.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 1.4,
      vy: 0,
      r: Math.max(18, Math.min(26, width * 0.055)),
      angle: 0,
      color,
      rollTimer: 0,
      lastRamp: -1,
    });
    AudioEngine.playBallPop();
  }

  // 初期ボールを1つ転がす
  spawnBall((width || 360) * 0.25, (height || 640) * 0.14);

  const onDown = (e) => {
    AudioEngine.unlock();
    const rect = canvas.getBoundingClientRect();
    spawnBall(e.clientX - rect.left, e.clientY - rect.top);
  };
  canvas.addEventListener('pointerdown', onDown);

  let rafId = 0;
  function loop() {
    ctx.clearRect(0, 0, width, height);

    // スロープ描画
    ramps.forEach((rp) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(0,0,0,0.08)';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rp.x1, rp.y1 + 5);
      ctx.lineTo(rp.x2, rp.y2 + 5);
      ctx.stroke();

      ctx.strokeStyle = rp.color;
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(rp.x1, rp.y1);
      ctx.lineTo(rp.x2, rp.y2);
      ctx.stroke();
      ctx.restore();
    });

    // ボール物理＆描画
    for (let i = balls.length - 1; i >= 0; i -= 1) {
      const b = balls[i];
      b.vy += 0.34;
      b.x += b.vx;
      b.y += b.vy;

      // 壁バウンド
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.7; }
      if (b.x > width - b.r) { b.x = width - b.r; b.vx = -Math.abs(b.vx) * 0.7; }

      // 各スロープとの当たり判定
      let onRamp = false;
      ramps.forEach((rp, rIdx) => {
        const dx = rp.x2 - rp.x1;
        const dy = rp.y2 - rp.y1;
        const lenSq = dx * dx + dy * dy;
        if (lenSq === 0) return;
        const t = Math.max(0, Math.min(1, ((b.x - rp.x1) * dx + (b.y - rp.y1) * dy) / lenSq));
        const closestX = rp.x1 + t * dx;
        const closestY = rp.y1 + t * dy;
        const distX = b.x - closestX;
        const distY = b.y - closestY;
        const dist = Math.hypot(distX, distY);
        const minDist = b.r + 8;

        if (dist < minDist && dist > 0.001) {
          const nx = distX / dist;
          const ny = distY / dist;
          // 上側からの接触
          if (ny < 0.35) {
            b.x = closestX + nx * minDist;
            b.y = closestY + ny * minDist;

            const dot = b.vx * nx + b.vy * ny;
            if (dot < 0) {
              if (b.lastRamp !== rIdx && Math.abs(dot) > 1.5) {
                b.lastRamp = rIdx;
                const notes = GAME_CONFIG.rollingBall.bounceNotes;
                AudioEngine.playBallBounce(notes[bounceNoteIdx % notes.length]);
                bounceNoteIdx += 1;
              }
              b.vx -= (1.32) * dot * nx;
              b.vy -= (1.32) * dot * ny;
            }
            // 斜面方向の転がり加速
            const slopeLen = Math.hypot(dx, dy);
            const tx = dx / slopeLen;
            const ty = dy / slopeLen;
            b.vx += tx * 0.24;
            b.vy += ty * 0.24;
            b.vx *= 0.992;
            onRamp = true;
          }
        }
      });

      b.angle += b.vx / b.r;

      if (onRamp && Math.abs(b.vx) > 1.1) {
        b.rollTimer += Math.abs(b.vx);
        if (b.rollTimer > 28) {
          b.rollTimer = 0;
          AudioEngine.playBallRollTick(0.85 + Math.random() * 0.45);
        }
      }

      if (b.y > height + b.r * 2) {
        balls.splice(i, 1);
        continue;
      }

      // カラフルなボール描画
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);

      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.fill();

      // 回転がわかる星・帯模様
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.arc(0, -b.r * 0.42, b.r * 0.26, 0, Math.PI * 2);
      ctx.arc(0, b.r * 0.42, b.r * 0.26, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(67, 56, 49, 0.14)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, b.r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('pointerdown', onDown);
  };
}

// --------------------------------------------------------------------------
// Game 6: ぴょんぴょん音階トランポリン (8匹の動物×ドレミファソラシド)
// --------------------------------------------------------------------------
function mountTrampolineGame(stage) {
  stage.innerHTML = `
    <div class="stage-trampoline">
      <canvas class="trampoline-canvas"></canvas>
    </div>
  `;

  const container = stage.querySelector('.stage-trampoline');
  const canvas = stage.querySelector('.trampoline-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const animals = GAME_CONFIG.trampoline.animals.map((a, idx) => ({
    ...a,
    idx,
    jumpY: 0,
    vy: 0,
    netDip: 0,
    notePulse: 0,
    hitNote: false,
  }));
  const stars = [];
  const activePointers = new Map();

  function resize() {
    const rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function triggerAnimalJump(idx) {
    const a = animals[idx];
    if (!a) return;
    const trampY = height * 0.78;
    const noteY = height * (0.36 - idx * 0.022);
    const targetDelta = trampY - noteY;
    // 音符にちょうど届く初速
    a.vy = -Math.sqrt(2 * 0.58 * targetDelta);
    a.netDip = 18;
    a.hitNote = false;
    AudioEngine.playTrampolineJump();
  }

  function laneFromX(x) {
    const pad = 12;
    const usable = Math.max(1, width - pad * 2);
    return Math.max(0, Math.min(7, Math.floor(((x - pad) / usable) * 8)));
  }

  const onDown = (e) => {
    AudioEngine.unlock();
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const lane = laneFromX(x);
    activePointers.set(e.pointerId, lane);
    triggerAnimalJump(lane);
  };

  const onMove = (e) => {
    if (!activePointers.has(e.pointerId)) return;
    const rect = canvas.getBoundingClientRect();
    const lane = laneFromX(e.clientX - rect.left);
    if (activePointers.get(e.pointerId) !== lane) {
      activePointers.set(e.pointerId, lane);
      triggerAnimalJump(lane);
    }
  };

  const onUp = (e) => activePointers.delete(e.pointerId);

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  function drawAnimalFace(cx, cy, r, a) {
    ctx.save();
    ctx.translate(cx, cy);

    // 耳
    ctx.fillStyle = a.earColor;
    if (a.type === 'rabbit') {
      ctx.beginPath();
      ctx.ellipse(-r * 0.42, -r * 1.15, r * 0.25, r * 0.65, -0.15, 0, Math.PI * 2);
      ctx.ellipse(r * 0.42, -r * 1.15, r * 0.25, r * 0.65, 0.15, 0, Math.PI * 2);
      ctx.fill();
    } else if (a.type === 'cat' || a.type === 'pig') {
      ctx.beginPath();
      ctx.moveTo(-r * 0.85, -r * 0.4);
      ctx.lineTo(-r * 0.65, -r * 1.15);
      ctx.lineTo(-r * 0.15, -r * 0.8);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(r * 0.85, -r * 0.4);
      ctx.lineTo(r * 0.65, -r * 1.15);
      ctx.lineTo(r * 0.15, -r * 0.8);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(-r * 0.68, -r * 0.72, r * 0.36, 0, Math.PI * 2);
      ctx.arc(r * 0.68, -r * 0.72, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
    }

    // 顔ベース
    ctx.fillStyle = a.color;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(67,56,49,0.14)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // パンダ目の周り
    if (a.type === 'panda') {
      ctx.fillStyle = '#3D3A4B';
      ctx.beginPath();
      ctx.ellipse(-r * 0.35, -r * 0.08, r * 0.24, r * 0.3, 0.2, 0, Math.PI * 2);
      ctx.ellipse(r * 0.35, -r * 0.08, r * 0.24, r * 0.3, -0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 目
    ctx.fillStyle = a.type === 'panda' ? '#FFFFFF' : '#433831';
    ctx.beginPath();
    ctx.arc(-r * 0.34, -r * 0.1, r * 0.11, 0, Math.PI * 2);
    ctx.arc(r * 0.34, -r * 0.1, r * 0.11, 0, Math.PI * 2);
    ctx.fill();

    // くちばし・鼻
    if (a.type === 'chick') {
      ctx.fillStyle = '#FF8C42';
      ctx.beginPath();
      ctx.moveTo(-r * 0.2, r * 0.1);
      ctx.lineTo(r * 0.2, r * 0.1);
      ctx.lineTo(0, r * 0.35);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = a.type === 'pig' ? '#FF8FA3' : '#5D4037';
      ctx.beginPath();
      ctx.ellipse(0, r * 0.16, r * 0.22, r * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  let rafId = 0;
  function loop() {
    ctx.clearRect(0, 0, width, height);

    const pad = 12;
    const laneW = (width - pad * 2) / 8;
    const trampY = height * 0.78;
    const animalR = Math.max(15, Math.min(26, laneW * 0.36));

    // 下のトランポリン描画
    ctx.save();
    ctx.fillStyle = '#FF9F68';
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(pad, trampY + 12, width - pad * 2, 18, 9);
    } else {
      ctx.rect(pad, trampY + 12, width - pad * 2, 18);
    }
    ctx.fill();
    ctx.fillStyle = '#5D4037';
    ctx.fillRect(pad + 14, trampY + 30, 10, 26);
    ctx.fillRect(width - pad - 24, trampY + 30, 10, 26);
    ctx.restore();

    // 各レーンのトランポリンネット・音符・動物
    for (let i = 0; i < 8; i += 1) {
      const a = animals[i];
      const cx = pad + laneW * (i + 0.5);
      const noteY = height * (0.36 - i * 0.022);

      // ジャンプ物理
      if (a.jumpY !== 0 || a.vy !== 0) {
        a.jumpY += a.vy;
        a.vy += 0.58;
        const animalY = trampY - animalR + a.jumpY;
        if (!a.hitNote && animalY <= noteY + animalR + 12) {
          a.hitNote = true;
          a.notePulse = 1;
          AudioEngine.playHarpXylophone(a.freq);
          for (let s = 0; s < 6; s += 1) {
            const ang = (Math.PI * 2 * s) / 6;
            stars.push({
              x: cx,
              y: noteY,
              vx: Math.cos(ang) * 2.4,
              vy: Math.sin(ang) * 2.4,
              r: 5,
              color: a.noteColor,
              alpha: 1,
            });
          }
        }
        if (a.jumpY >= 0) {
          a.jumpY = 0;
          a.vy = 0;
          a.netDip = 10;
        }
      }
      a.netDip *= 0.82;
      a.notePulse *= 0.88;

      // 弾力のあるトランポリンシート
      ctx.save();
      ctx.strokeStyle = a.noteColor;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - laneW * 0.44, trampY + 12);
      ctx.quadraticCurveTo(cx, trampY + 12 + a.netDip, cx + laneW * 0.44, trampY + 12);
      ctx.stroke();
      ctx.restore();

      // 空中の音符
      const nScale = 1 + a.notePulse * 0.45;
      ctx.save();
      ctx.translate(cx, noteY);
      ctx.scale(nScale, nScale);
      ctx.fillStyle = a.noteColor;
      ctx.beginPath();
      ctx.arc(-4, 6, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = a.noteColor;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(3, 6);
      ctx.lineTo(3, -16);
      ctx.lineTo(13, -12);
      ctx.stroke();
      ctx.fillStyle = '#433831';
      ctx.font = 'bold 12px "Zen Maru Gothic", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(a.note, 0, 28);
      ctx.restore();

      // 動物描画
      drawAnimalFace(cx, trampY - animalR + a.jumpY + a.netDip * 0.65, animalR, a);
    }

    // 音符ヒットのキラキラ星
    for (let i = stars.length - 1; i >= 0; i -= 1) {
      const st = stars[i];
      st.x += st.vx;
      st.y += st.vy;
      st.alpha -= 0.032;
      if (st.alpha <= 0) {
        stars.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = st.alpha;
      ctx.fillStyle = st.color;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('pointercancel', onUp);
  };
}

// --------------------------------------------------------------------------
// Game 7: タマゴがパカッ！なにがでるかな？ (3回タップで10種ランダム)
// --------------------------------------------------------------------------
function mountEggHatchGame(stage) {
  const surprises = GAME_CONFIG.eggHatch.surprises;
  const themes = GAME_CONFIG.eggHatch.eggThemes;

  let taps = 0; // 0 -> 1 -> 2 -> 3 (hatched)
  let themeIdx = 0;
  let currentSurprise = surprises[0];
  let lastSurpriseId = null;
  let isVoiceLocked = false;
  let unmounted = false;
  let lockUntil = 0;
  let boingTimer = 0;
  let muteCooldownTimer = 0;
  const confetti = [];
  let confettiRaf = 0;

  stage.innerHTML = `
    <div class="stage-egg" id="egg-stage">
      <div class="egg-arena" id="egg-arena">
        <div class="egg-sunburst" aria-hidden="true"></div>
        <div class="egg-svg-wrap" id="egg-svg-wrap"></div>
      </div>
      <div class="egg-caption" id="egg-caption">タマゴを タップしてね！</div>
      <canvas class="confetti-canvas" id="egg-confetti"></canvas>
    </div>
  `;

  const eggStage = stage.querySelector('#egg-stage');
  const arena = stage.querySelector('#egg-arena');
  const svgWrap = stage.querySelector('#egg-svg-wrap');
  const caption = stage.querySelector('#egg-caption');
  const confettiCanvas = stage.querySelector('#egg-confetti');
  const cctx = confettiCanvas.getContext('2d');

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfetti();
  window.addEventListener('resize', resizeConfetti);

  function spawnConfetti(cx = window.innerWidth / 2, cy = window.innerHeight * 0.45, count = 42) {
    const colors = ['#FF6B6B', '#FFD166', '#6BCB9B', '#4DABF7', '#B197FC', '#FF9AA2'];
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const sp = 3 + Math.random() * 8;
      confetti.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 4.5,
        w: 8 + Math.random() * 7,
        h: 5 + Math.random() * 5,
        rot: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        alpha: 1,
      });
    }
  }

  function loopConfetti() {
    cctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    for (let i = confetti.length - 1; i >= 0; i -= 1) {
      const p = confetti[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.22;
      p.rot += p.vRot;
      p.alpha -= 0.013;
      if (p.alpha <= 0) {
        confetti.splice(i, 1);
        continue;
      }
      cctx.save();
      cctx.globalAlpha = p.alpha;
      cctx.translate(p.x, p.y);
      cctx.rotate(p.rot);
      cctx.fillStyle = p.color;
      cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      cctx.restore();
    }
    confettiRaf = requestAnimationFrame(loopConfetti);
  }
  confettiRaf = requestAnimationFrame(loopConfetti);

  function renderEggSvg(crackStage) {
    const theme = themes[themeIdx];
    const crack1 =
      crackStage >= 1
        ? `<path d="M100 58 L88 84 L106 104 L92 126" fill="none" stroke="#7F5539" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
        : '';
    const crack2 =
      crackStage >= 2
        ? `<path d="M44 128 L68 118 L86 134 L112 114 L132 130 L156 120" fill="none" stroke="#7F5539" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
           <path d="M126 74 L112 94 L128 110" fill="none" stroke="#7F5539" stroke-width="4.5" stroke-linecap="round"/>`
        : '';

    return `
      <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg">
        <!-- わらのお皿 -->
        <ellipse cx="100" cy="186" rx="76" ry="18" fill="#E9C46A" stroke="#D4A33B" stroke-width="4"/>
        <!-- タマゴ -->
        <path d="M100 22 C144 22 164 88 164 134 C164 170 138 192 100 192 C62 192 36 170 36 134 C36 88 56 22 100 22 Z" fill="${theme.base}" stroke="#E0C394" stroke-width="5"/>
        <circle cx="72" cy="76" r="10" fill="${theme.spot}" opacity="0.75"/>
        <circle cx="132" cy="96" r="13" fill="${theme.spot}" opacity="0.75"/>
        <circle cx="68" cy="146" r="12" fill="${theme.spot}" opacity="0.75"/>
        <circle cx="128" cy="158" r="9" fill="${theme.spot}" opacity="0.75"/>
        ${crack1}
        ${crack2}
      </svg>
    `;
  }

  function pickRandomSurprise() {
    const candidates = surprises.filter((s) => s.id !== lastSurpriseId);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || surprises[0];
    lastSurpriseId = chosen.id;
    return chosen;
  }

  function syncVoiceClasses() {
    arena.classList.toggle('is-talking', isVoiceLocked && taps === 3);
  }

  function render() {
    arena.classList.remove('is-wobble', 'is-hatch', 'is-talking');
    void arena.offsetWidth;

    if (taps < 3) {
      svgWrap.innerHTML = renderEggSvg(taps);
      if (taps === 0) {
        caption.textContent = 'タマゴを タップしてね！';
      } else if (taps === 1) {
        caption.textContent = 'ピキッ！あともうすこし！';
        arena.classList.add('is-wobble');
      } else {
        caption.textContent = 'ビキビキッ！つぎで パカッ！';
        arena.classList.add('is-wobble');
      }
    } else {
      svgWrap.innerHTML = currentSurprise.svg;
      caption.textContent = `パカッ！ ${currentSurprise.label}！`;
      arena.classList.add('is-hatch');
      syncVoiceClasses();
    }
  }
  render();

  function triggerTapBoing(e) {
    svgWrap.classList.remove('is-tap-boing');
    void svgWrap.offsetWidth;
    svgWrap.classList.add('is-tap-boing');
    clearTimeout(boingTimer);
    boingTimer = setTimeout(() => svgWrap.classList.remove('is-tap-boing'), 380);
    const cx = typeof e?.clientX === 'number' && e.clientX > 0 ? e.clientX : window.innerWidth / 2;
    const cy = typeof e?.clientY === 'number' && e.clientY > 0 ? e.clientY : window.innerHeight * 0.45;
    spawnConfetti(cx, cy, 16);
  }

  const onTap = async (e) => {
    AudioEngine.unlock();
    if (isVoiceLocked) {
      triggerTapBoing(e);
      return;
    }

    const now = performance.now();
    if (now < lockUntil) return;
    lockUntil = now + 260;

    if (taps < 2) {
      taps += 1;
      render();
      AudioEngine.playEggCrack(taps);
    } else if (taps === 2) {
      taps = 3;
      isVoiceLocked = true;
      currentSurprise = pickRandomSurprise();
      render();
      spawnConfetti();
      AudioEngine.playEggHatch();
      const played = await AudioEngine.playVoice(currentSurprise.audioPath, currentSurprise.speech, {
        pitch: 1.22,
        rate: 0.96,
        delayMs: 220,
      });
      if (unmounted) return;
      if (!played) {
        clearTimeout(muteCooldownTimer);
        await new Promise((r) => {
          muteCooldownTimer = setTimeout(r, 550);
        });
        if (unmounted) return;
      }
      isVoiceLocked = false;
      syncVoiceClasses();
    } else {
      taps = 0;
      themeIdx = (themeIdx + 1) % themes.length;
      render();
      AudioEngine.playBell(587.33);
    }
  };

  eggStage.addEventListener('pointerdown', onTap);

  return () => {
    unmounted = true;
    clearTimeout(boingTimer);
    clearTimeout(muteCooldownTimer);
    cancelAnimationFrame(confettiRaf);
    window.removeEventListener('resize', resizeConfetti);
    eggStage.removeEventListener('pointerdown', onTap);
    AudioEngine.stopSpeech();
  };
}

// --------------------------------------------------------------------------
// Game 8: おやすみ電気スイッチ (昼・夜 各4パターンランダム切替)
// --------------------------------------------------------------------------
function mountDayNightSwitchGame(stage) {
  const dayPatterns = GAME_CONFIG.dayNight.dayPatterns;
  const nightPatterns = GAME_CONFIG.dayNight.nightPatterns;

  let isDay = true;
  let lastDayId = null;
  let lastNightId = null;
  let currentPattern = dayPatterns[0];
  let lockUntil = 0;

  stage.innerHTML = `
    <div class="stage-daynight" id="daynight-stage">
      <div class="daynight-scene">
        <div class="daynight-svg-box" id="daynight-svg"></div>
        <div class="daynight-switch-badge" id="daynight-badge"></div>
      </div>
    </div>
  `;

  const wrap = stage.querySelector('#daynight-stage');
  const svgBox = stage.querySelector('#daynight-svg');
  const badge = stage.querySelector('#daynight-badge');

  function pickPattern(list, lastId) {
    const pool = list.filter((p) => p.id !== lastId);
    return pool[Math.floor(Math.random() * pool.length)] || list[0];
  }

  function render() {
    wrap.style.background = currentPattern.bg;
    svgBox.innerHTML = currentPattern.svg;
    svgBox.style.animation = 'none';
    void svgBox.offsetWidth;
    svgBox.style.animation = '';

    badge.className = `daynight-switch-badge ${isDay ? 'daynight-switch-badge--day' : 'daynight-switch-badge--night'}`;
    badge.textContent = currentPattern.label;
  }

  currentPattern = pickPattern(dayPatterns, null);
  lastDayId = currentPattern.id;
  render();

  const onTap = () => {
    AudioEngine.unlock();
    const now = performance.now();
    if (now < lockUntil) return;
    lockUntil = now + 260;

    AudioEngine.playLightSwitch();
    isDay = !isDay;

    if (isDay) {
      currentPattern = pickPattern(dayPatterns, lastDayId);
      lastDayId = currentPattern.id;
      render();
      AudioEngine.playBirdChirps();
    } else {
      currentPattern = pickPattern(nightPatterns, lastNightId);
      lastNightId = currentPattern.id;
      render();
      AudioEngine.playLullabyOrgel();
    }
  };

  wrap.addEventListener('pointerdown', onTap);

  return () => {
    wrap.removeEventListener('pointerdown', onTap);
  };
}

// --------------------------------------------------------------------------
// Game 9: お空に打ち上げ花火 (星・ハート・菊)
// --------------------------------------------------------------------------
function mountFireworksGame(stage) {
  stage.innerHTML = `
    <div class="stage-fireworks">
      <canvas class="fireworks-canvas"></canvas>
    </div>
  `;

  const container = stage.querySelector('.stage-fireworks');
  const canvas = stage.querySelector('.fireworks-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let shapeIndex = 0;

  const bgStars = [];
  const rockets = [];
  const sparks = [];

  function initStars() {
    bgStars.length = 0;
    for (let i = 0; i < 42; i += 1) {
      bgStars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        r: 1 + Math.random() * 2,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function resize() {
    const rect = container.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStars();
  }
  resize();
  window.addEventListener('resize', resize);

  function explodeFirework(cx, cy, color, shape) {
    AudioEngine.playFireworkBurst();
    const palette = GAME_CONFIG.fireworks.palette;
    const altColor = palette[(palette.indexOf(color) + 2) % palette.length];

    if (shape === 'heart') {
      const count = 34;
      for (let i = 0; i < count; i += 1) {
        const t = (Math.PI * 2 * i) / count;
        const hx = 16 * Math.pow(Math.sin(t), 3);
        const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        sparks.push({
          x: cx,
          y: cy,
          vx: hx * 0.24,
          vy: hy * 0.24,
          r: 4.5,
          color: i % 2 === 0 ? color : altColor,
          alpha: 1,
          decay: 0.015,
        });
      }
    } else if (shape === 'star') {
      const arms = 10;
      for (let i = 0; i < 40; i += 1) {
        const armIdx = i % arms;
        const ang = (Math.PI * 2 * armIdx) / arms - Math.PI / 2;
        const speedBase = armIdx % 2 === 0 ? 5.2 : 2.7;
        const layer = 0.6 + (Math.floor(i / arms) * 0.2);
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * speedBase * layer,
          vy: Math.sin(ang) * speedBase * layer,
          r: 4.2,
          color: i % 3 === 0 ? '#FFFFFF' : color,
          alpha: 1,
          decay: 0.015,
        });
      }
    } else {
      // 華やかな大輪花火
      for (let i = 0; i < 40; i += 1) {
        const ang = (Math.PI * 2 * i) / 40 + Math.random() * 0.1;
        const sp = 2.4 + Math.random() * 4.2;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * sp,
          vy: Math.sin(ang) * sp,
          r: 3.5 + Math.random() * 2.5,
          color: i % 2 === 0 ? color : altColor,
          alpha: 1,
          decay: 0.014 + Math.random() * 0.006,
        });
      }
    }
  }

  function launchRocket(tx, ty) {
    const palette = GAME_CONFIG.fireworks.palette;
    const shapes = GAME_CONFIG.fireworks.shapes;
    const color = palette[Math.floor(Math.random() * palette.length)];
    const shape = shapes[shapeIndex % shapes.length];
    shapeIndex += 1;

    const targetY = Math.min(ty, height * 0.72);
    const startX = tx + (Math.random() - 0.5) * 32;
    const startY = height + 10;
    const riseFrames = 32;

    rockets.push({
      x: startX,
      y: startY,
      vx: (tx - startX) / riseFrames,
      vy: (targetY - startY) / riseFrames,
      framesLeft: riseFrames,
      color,
      shape,
    });
    AudioEngine.playFireworkLaunch(riseFrames / 60);
  }

  const onDown = (e) => {
    AudioEngine.unlock();
    const rect = canvas.getBoundingClientRect();
    launchRocket(e.clientX - rect.left, e.clientY - rect.top);
  };
  canvas.addEventListener('pointerdown', onDown);

  let elapsed = 0;
  let rafId = 0;
  function loop() {
    elapsed += 1;
    // 残像フェード
    ctx.fillStyle = 'rgba(13, 19, 43, 0.22)';
    ctx.fillRect(0, 0, width, height);

    // 背景の星
    for (const s of bgStars) {
      const tw = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 0.05 + s.phase));
      ctx.fillStyle = `rgba(255, 250, 220, ${tw})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 打ち上げ中の光の玉
    for (let i = rockets.length - 1; i >= 0; i -= 1) {
      const rk = rockets[i];
      rk.x += rk.vx;
      rk.y += rk.vy;
      rk.framesLeft -= 1;

      ctx.save();
      ctx.fillStyle = '#FFF3BF';
      ctx.beginPath();
      ctx.arc(rk.x, rk.y, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (rk.framesLeft <= 0) {
        explodeFirework(rk.x, rk.y, rk.color, rk.shape);
        rockets.splice(i, 1);
      }
    }

    // 花火パーティクル
    for (let i = sparks.length - 1; i >= 0; i -= 1) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vx *= 0.975;
      sp.vy = sp.vy * 0.975 + 0.065;
      sp.alpha -= sp.decay;

      if (sp.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = sp.alpha;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  }
  rafId = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('pointerdown', onDown);
  };
}

const GAME_RUNNERS = {
  bubbles: mountBubblesGame,
  peekaboo: mountPeekabooGame,
  kaleidoscope: mountKaleidoscopeGame,
  bath_duck: mountBathDuckGame,
  rolling_ball: mountRollingBallGame,
  trampoline: mountTrampolineGame,
  egg_hatch: mountEggHatchGame,
  day_night_switch: mountDayNightSwitchGame,
  fireworks: mountFireworksGame,
};

/* ==========================================================================
   5. アプリ全体ルーティング・長押し戻る・音声トグル・PWA制御
   ========================================================================== */
const homeView = document.getElementById('home-view');
const gameView = document.getElementById('game-view');
const gameStage = document.getElementById('game-stage');
const homeGridContainer = document.getElementById('home-grid-container');
const muteToggleBtn = document.getElementById('mute-toggle-btn');
const muteIconEl = document.getElementById('mute-icon');
const muteLabelEl = document.getElementById('mute-label');
const backHoldBtn = document.getElementById('back-hold-btn');
const backRingProgress = document.getElementById('back-ring-progress');
const stageTransitionOverlay = document.getElementById('stage-transition-overlay');
const pwaInstallBtn = document.getElementById('pwa-install-btn');
const iosInstallModal = document.getElementById('ios-install-modal');
const iosModalClose = document.getElementById('ios-modal-close');
const installModalBody = document.getElementById('install-modal-body');
const offlineBanner = document.getElementById('offline-banner');

let activeGameCleanup = null;

const continuousState = {
  active: false,
  queue: [],
  index: 0,
  stepTimerId: null,
  transitionOutTimerId: null,
  transitionEndTimerId: null,
};

function clearContinuousTimers() {
  if (continuousState.stepTimerId !== null) {
    clearTimeout(continuousState.stepTimerId);
    continuousState.stepTimerId = null;
  }
  if (continuousState.transitionOutTimerId !== null) {
    clearTimeout(continuousState.transitionOutTimerId);
    continuousState.transitionOutTimerId = null;
  }
  if (continuousState.transitionEndTimerId !== null) {
    clearTimeout(continuousState.transitionEndTimerId);
    continuousState.transitionEndTimerId = null;
  }
}

function attachLongPressHome(btnEl, progressEl, radius, durationMs, onComplete) {
  const circumference = 2 * Math.PI * radius;
  progressEl.style.strokeDasharray = String(circumference);
  progressEl.style.strokeDashoffset = String(circumference);

  let holdingPointerId = null;
  let holdStart = 0;
  let holdRaf = 0;

  function resetHold() {
    holdingPointerId = null;
    cancelAnimationFrame(holdRaf);
    btnEl.classList.remove('is-holding');
    progressEl.style.strokeDashoffset = String(circumference);
  }

  function tickHold(now) {
    if (holdingPointerId === null) return;
    const elapsed = now - holdStart;
    const progress = Math.min(1, elapsed / durationMs);
    progressEl.style.strokeDashoffset = String(circumference * (1 - progress));

    if (progress >= 1) {
      resetHold();
      AudioEngine.playBell(783.99);
      onComplete();
      return;
    }
    holdRaf = requestAnimationFrame(tickHold);
  }

  const onDown = (e) => {
    e.stopPropagation();
    AudioEngine.unlock();
    if (holdingPointerId !== null) return;
    holdingPointerId = e.pointerId;
    try {
      btnEl.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unsupported
    }
    holdStart = performance.now();
    btnEl.classList.add('is-holding');
    holdRaf = requestAnimationFrame(tickHold);
  };

  const cancelIfSame = (e) => {
    if (e.pointerId === holdingPointerId) {
      resetHold();
    }
  };

  btnEl.addEventListener('pointerdown', onDown);
  btnEl.addEventListener('pointerup', cancelIfSame);
  btnEl.addEventListener('pointercancel', cancelIfSame);

  return () => {
    resetHold();
    btnEl.removeEventListener('pointerdown', onDown);
    btnEl.removeEventListener('pointerup', cancelIfSame);
    btnEl.removeEventListener('pointercancel', cancelIfSame);
  };
}

function renderMuteButton() {
  const muted = appState.isMuted;
  muteToggleBtn.setAttribute('aria-pressed', String(muted));
  muteLabelEl.textContent = muted ? 'おと OFF' : 'おと ON';
  muteIconEl.innerHTML = muted
    ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`
    : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
}

muteToggleBtn.addEventListener('click', () => {
  appState.isMuted = !appState.isMuted;
  StorageManager.save(appState);
  renderMuteButton();
  if (appState.isMuted) {
    AudioEngine.stopSpeech();
  } else {
    AudioEngine.unlock();
    AudioEngine.playBell(659.25);
  }
});

function renderHomeGrid() {
  const continuousBtnHtml = `
    <button type="button" id="continuous-play-btn" class="continuous-play-btn">
      <span class="continuous-play-left">
        <span class="continuous-play-icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <circle cx="28" cy="30" r="13" fill="#E8A87C"/>
            <circle cx="72" cy="30" r="13" fill="#E8A87C"/>
            <circle cx="50" cy="54" r="32" fill="#F2B88D"/>
            <ellipse cx="50" cy="63" rx="15" ry="12" fill="#FFF6EC"/>
            <ellipse cx="50" cy="57" rx="5" ry="3.5" fill="#5D4037"/>
            <circle cx="38" cy="48" r="4" fill="#4A352E"/>
            <circle cx="62" cy="48" r="4" fill="#4A352E"/>
          </svg>
        </span>
        <span class="continuous-play-text">
          <span class="continuous-play-title">れんぞくプレイ</span>
          <span class="continuous-play-sub">ランダム5つ・2ふんずつ じどうで つぎへ</span>
        </span>
      </span>
      <span class="continuous-play-arrow" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="7,4 20,12 7,20"/>
        </svg>
      </span>
    </button>
  `;

  const bandsHtml = AGE_GROUPS.map((group) => {
    const games = MINI_GAMES_DATA.filter((g) => g.ageGroup === group.index);
    return `
      <section class="age-band age-band--${group.index}" aria-label="${group.title}">
        <div class="age-band-header">
          <h2 class="age-band-title">${group.title}</h2>
          <span class="age-band-sub">${group.subtitle}</span>
        </div>
        <div class="games-row">
          ${games
            .map((game) => {
              const count = appState.playCounts[game.id] || 0;
              const countText = count > 0 ? `あそんだ ${count}かい` : 'タップしてね';
              return `
              <button type="button" class="game-card" data-game-id="${game.id}">
                <div class="game-card-icon">${game.iconSvg}</div>
                <div class="game-card-title">${game.title}</div>
                <div class="game-card-plays">${countText}</div>
              </button>
            `;
            })
            .join('')}
        </div>
      </section>
    `;
  }).join('');

  homeGridContainer.innerHTML = continuousBtnHtml + bandsHtml;

  const continuousPlayBtn = document.getElementById('continuous-play-btn');
  if (continuousPlayBtn) {
    continuousPlayBtn.addEventListener('click', () => {
      AudioEngine.unlock();
      startContinuousPlay();
    });
  }

  homeGridContainer.querySelectorAll('.game-card').forEach((card) => {
    card.addEventListener('click', () => {
      AudioEngine.unlock();
      clearContinuousTimers();
      continuousState.active = false;
      openGame(card.dataset.gameId);
    });
  });
}

function mountGameById(gameId) {
  const runner = GAME_RUNNERS[gameId];
  if (!runner) return;

  appState.playCounts[gameId] = (appState.playCounts[gameId] || 0) + 1;
  StorageManager.save(appState);

  if (activeGameCleanup) {
    activeGameCleanup();
    activeGameCleanup = null;
  }

  backHoldBtn.hidden = false;
  homeView.hidden = true;
  gameView.hidden = false;
  activeGameCleanup = runner(gameStage);
}

function openGame(gameId) {
  AudioEngine.playBell(587.33);
  mountGameById(gameId);
}

function mountContinuousCompleteScreen() {
  if (activeGameCleanup) {
    activeGameCleanup();
    activeGameCleanup = null;
  }
  AudioEngine.stopSpeech();
  backHoldBtn.hidden = true;

  const cfg = GAME_CONFIG.continuousPlay;
  gameStage.innerHTML = `
    <div class="stage-complete">
      <div class="complete-bear-wrap">${cfg.endBearSvg}</div>
      <h2 class="complete-title">${cfg.endTitle}</h2>
      <button
        type="button"
        id="complete-home-btn"
        class="complete-home-btn"
        aria-label="ホームにもどる（2びょう ながおし）"
      >
        <svg class="complete-ring-svg" viewBox="0 0 132 132" width="132" height="132" aria-hidden="true">
          <circle class="complete-ring-track" cx="66" cy="66" r="58" />
          <circle id="complete-ring-progress" class="complete-ring-progress" cx="66" cy="66" r="58" />
        </svg>
        <span class="complete-btn-inner">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
          </svg>
          <span class="complete-btn-label">ホームにもどる</span>
          <span class="complete-btn-hint">2びょう ながおし</span>
        </span>
      </button>
    </div>
  `;

  AudioEngine.playOrgel([523.25, 659.25, 783.99, 1046.5]);
  AudioEngine.playVoice(cfg.endAudioPath, cfg.endSpeech, {
    pitch: 1.2,
    rate: 0.94,
    delayMs: 280,
  });

  const completeHomeBtn = document.getElementById('complete-home-btn');
  const completeRingProgress = document.getElementById('complete-ring-progress');
  const detach = attachLongPressHome(
    completeHomeBtn,
    completeRingProgress,
    58,
    cfg.holdToReturnMs,
    goHome
  );

  activeGameCleanup = () => {
    detach();
    AudioEngine.stopSpeech();
  };
}

function runSeamlessTransition(onSwap) {
  const fadeMs = GAME_CONFIG.continuousPlay.transitionMs;
  stageTransitionOverlay.hidden = false;
  stageTransitionOverlay.classList.remove('is-visible');
  void stageTransitionOverlay.offsetWidth;

  gameStage.classList.remove('is-arriving');
  gameStage.classList.add('is-leaving');
  stageTransitionOverlay.classList.add('is-visible');
  AudioEngine.playOrgel([523.25, 659.25, 783.99]);

  continuousState.transitionOutTimerId = setTimeout(() => {
    continuousState.transitionOutTimerId = null;
    if (!continuousState.active) return;

    onSwap();

    gameStage.classList.remove('is-leaving');
    gameStage.classList.add('is-arriving');
    stageTransitionOverlay.classList.remove('is-visible');

    continuousState.transitionEndTimerId = setTimeout(() => {
      continuousState.transitionEndTimerId = null;
      gameStage.classList.remove('is-arriving');
      stageTransitionOverlay.hidden = true;
    }, fadeMs);
  }, fadeMs);
}

function scheduleNextContinuousStep() {
  clearContinuousTimers();
  if (!continuousState.active) return;

  continuousState.stepTimerId = setTimeout(() => {
    continuousState.stepTimerId = null;
    if (!continuousState.active) return;

    continuousState.index += 1;
    if (continuousState.index < continuousState.queue.length) {
      const nextGame = continuousState.queue[continuousState.index];
      runSeamlessTransition(() => {
        AudioEngine.stopSpeech();
        mountGameById(nextGame.id);
        scheduleNextContinuousStep();
      });
    } else {
      runSeamlessTransition(() => {
        continuousState.active = false;
        mountContinuousCompleteScreen();
      });
    }
  }, GAME_CONFIG.continuousPlay.durationPerGameMs);
}

function startContinuousPlay() {
  clearContinuousTimers();
  const pool = [...MINI_GAMES_DATA];
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  continuousState.active = true;
  continuousState.queue = pool.slice(0, GAME_CONFIG.continuousPlay.gameCount);
  continuousState.index = 0;

  gameStage.classList.remove('is-leaving', 'is-arriving');
  stageTransitionOverlay.classList.remove('is-visible');
  stageTransitionOverlay.hidden = true;

  openGame(continuousState.queue[0].id);
  gameStage.classList.add('is-arriving');
  setTimeout(() => gameStage.classList.remove('is-arriving'), 460);
  scheduleNextContinuousStep();
}

function goHome() {
  clearContinuousTimers();
  continuousState.active = false;
  continuousState.queue = [];
  continuousState.index = 0;

  stageTransitionOverlay.classList.remove('is-visible');
  stageTransitionOverlay.hidden = true;
  gameStage.classList.remove('is-leaving', 'is-arriving');

  if (activeGameCleanup) {
    activeGameCleanup();
    activeGameCleanup = null;
  }
  AudioEngine.stopSpeech();
  gameStage.innerHTML = '';
  backHoldBtn.hidden = false;
  gameView.hidden = true;
  homeView.hidden = false;
  renderHomeGrid();
}

// --------------------------------------------------------------------------
// 乳幼児向け誤タップ防止「2秒間長押し」ホームボタン（マルチタッチ分離対応）
// --------------------------------------------------------------------------
attachLongPressHome(
  backHoldBtn,
  backRingProgress,
  31,
  GAME_CONFIG.continuousPlay.holdToReturnMs,
  goHome
);

// --------------------------------------------------------------------------
// PWA インストール導線（インストール済み時は自動非表示） & オフライン・SW更新
// --------------------------------------------------------------------------
let deferredInstallPrompt = null;
let appInstalled = false;

const isIOS =
  /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
  (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);

function isRunningStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    window.navigator.standalone === true
  );
}

function updateInstallButtonVisibility() {
  pwaInstallBtn.hidden = appInstalled || isRunningStandalone();
}

updateInstallButtonVisibility();

['standalone', 'minimal-ui', 'fullscreen'].forEach((mode) => {
  const mql = window.matchMedia(`(display-mode: ${mode})`);
  if (mql.addEventListener) {
    mql.addEventListener('change', updateInstallButtonVisibility);
  }
});

if ('getInstalledRelatedApps' in navigator) {
  try {
    navigator.getInstalledRelatedApps()
      .then((apps) => {
        if (Array.isArray(apps) && apps.length > 0) {
          appInstalled = true;
          updateInstallButtonVisibility();
        }
      })
      .catch(() => {});
  } catch {
    // ignore cross-origin iframe restriction
  }
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  updateInstallButtonVisibility();
});

window.addEventListener('appinstalled', () => {
  appInstalled = true;
  deferredInstallPrompt = null;
  updateInstallButtonVisibility();
});

pwaInstallBtn.addEventListener('click', async () => {
  if (deferredInstallPrompt) {
    await deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      appInstalled = true;
      updateInstallButtonVisibility();
    }
    deferredInstallPrompt = null;
  } else if (isIOS) {
    installModalBody.innerHTML =
      '1. Safariの下（または上）にある <strong>共有ボタン</strong> をタップします。<br />' +
      '2. 下にスクロールして <strong>「ホーム画面に追加」</strong> をえらびます。';
    iosInstallModal.hidden = false;
  } else {
    installModalBody.innerHTML =
      '1. ブラウザのアドレスバー右側の <strong>インストールアイコン</strong>、または右上のメニュー（<strong>⋮</strong>）を開きます。<br />' +
      '2. <strong>「アプリをインストール」</strong> または <strong>「ホーム画面に追加」</strong> をえらびます。';
    iosInstallModal.hidden = false;
  }
});

iosModalClose.addEventListener('click', () => {
  iosInstallModal.hidden = true;
});

(() => {
  try {
    const touchLink = document.querySelector('link[rel="apple-touch-icon"]');
    if (!touchLink) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 180;
      c.height = 180;
      const cctx = c.getContext('2d');
      if (!cctx) return;
      cctx.drawImage(img, 0, 0, 180, 180);
      touchLink.setAttribute('href', c.toDataURL('image/png'));
    };
    img.src = './icon.svg';
  } catch {
    // ignore
  }
})();

function updateOnlineUI() {
  offlineBanner.hidden = navigator.onLine;
}
window.addEventListener('online', updateOnlineUI);
window.addEventListener('offline', updateOnlineUI);
updateOnlineUI();

if ('serviceWorker' in navigator) {
  let refreshing = false;
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', {
        scope: './',
        updateViaCache: 'none',
      });
      registration.update().catch(() => {});

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            newWorker.postMessage({ type: 'SKIP_WAITING' });
          }
        });
      });
    } catch {
      // ignore
    }
  });
}

renderMuteButton();
renderHomeGrid();
if (typeof window !== 'undefined') {
  window.addEventListener('load', () => {
    setTimeout(() => AudioEngine.preloadAllVoices(), 400);
  });
}
