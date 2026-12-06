/* ==========================================================================
   こどもっち - 0〜3歳向け知育ミニゲーム集PWA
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
    title: '0〜1さい',
    subtitle: 'さわる・みる',
    /* TODO: 画像・音声差し替え用パス */
    imageAssetPath: null,
  },
  {
    index: 1,
    title: '1〜2さい',
    subtitle: 'なぞる・しる',
    /* TODO: 画像・音声差し替え用パス */
    imageAssetPath: null,
  },
  {
    index: 2,
    title: '2〜3さい',
    subtitle: 'くらべる・はめる',
    /* TODO: 画像・音声差し替え用パス */
    imageAssetPath: null,
  },
];

/* --------------------------------------------------------------------------
   共通インラインSVGパーツ生成ヘルパー（オンメモリリソース原則）
   -------------------------------------------------------------------------- */
const SVG_ILLUSTRATIONS = {
  // くま（シャボン玉・いないいないばあ共通ベース）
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
      <!-- 両手で顔を隠す -->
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

  // 図鑑・比較用モチーフSVG
  dog: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="36" cy="78" rx="18" ry="34" transform="rotate(16 36 78)" fill="#C68B59"/>
      <ellipse cx="124" cy="78" rx="18" ry="34" transform="rotate(-16 124 78)" fill="#C68B59"/>
      <circle cx="80" cy="82" r="46" fill="#E6AE75"/>
      <ellipse cx="80" cy="96" rx="24" ry="19" fill="#FFF3E0"/>
      <ellipse cx="80" cy="87" rx="8" ry="6" fill="#4A352E"/>
      <circle cx="62" cy="72" r="6" fill="#4A352E"/>
      <circle cx="98" cy="72" r="6" fill="#4A352E"/>
      <circle cx="60" cy="70" r="2" fill="#FFFFFF"/>
      <circle cx="96" cy="70" r="2" fill="#FFFFFF"/>
      <path d="M70 100 Q80 110 90 100" fill="none" stroke="#4A352E" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="80" cy="109" rx="7" ry="8" fill="#FF8FA3"/>
    </svg>`,
  cat: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <polygon points="36,68 42,26 72,50" fill="#FFB86C"/>
      <polygon points="124,68 118,26 88,50" fill="#FFB86C"/>
      <circle cx="80" cy="86" r="44" fill="#FFD194"/>
      <circle cx="63" cy="78" r="6" fill="#4A352E"/>
      <circle cx="97" cy="78" r="6" fill="#4A352E"/>
      <circle cx="61" cy="76" r="2" fill="#FFFFFF"/>
      <circle cx="95" cy="76" r="2" fill="#FFFFFF"/>
      <polygon points="75,90 85,90 80,96" fill="#FF8599"/>
      <path d="M70 101 Q80 110 90 101" fill="none" stroke="#4A352E" stroke-width="3.8" stroke-linecap="round"/>
      <line x1="34" y1="86" x2="54" y2="90" stroke="#9C7A54" stroke-width="3" stroke-linecap="round"/>
      <line x1="34" y1="96" x2="54" y2="96" stroke="#9C7A54" stroke-width="3" stroke-linecap="round"/>
      <line x1="126" y1="86" x2="106" y2="90" stroke="#9C7A54" stroke-width="3" stroke-linecap="round"/>
      <line x1="126" y1="96" x2="106" y2="96" stroke="#9C7A54" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
  elephant: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="32" cy="78" rx="22" ry="34" fill="#8CC5E3"/>
      <ellipse cx="34" cy="78" rx="13" ry="22" fill="#FFC2D1"/>
      <ellipse cx="128" cy="78" rx="22" ry="34" fill="#8CC5E3"/>
      <ellipse cx="126" cy="78" rx="13" ry="22" fill="#FFC2D1"/>
      <circle cx="80" cy="78" r="42" fill="#A6D5EE"/>
      <path d="M73 84 Q73 128 96 130 Q108 130 106 118" fill="none" stroke="#A6D5EE" stroke-width="18" stroke-linecap="round"/>
      <circle cx="62" cy="68" r="5.5" fill="#3D4C59"/>
      <circle cx="98" cy="68" r="5.5" fill="#3D4C59"/>
      <circle cx="60" cy="66" r="2" fill="#FFFFFF"/>
      <circle cx="96" cy="66" r="2" fill="#FFFFFF"/>
      <ellipse cx="52" cy="82" rx="7" ry="4.5" fill="#FF9AA2" opacity="0.6"/>
      <ellipse cx="108" cy="82" rx="7" ry="4.5" fill="#FF9AA2" opacity="0.6"/>
    </svg>`,
  policeCar: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <rect x="70" y="34" width="20" height="14" rx="5" fill="#FF595E"/>
      <path d="M38 82 L50 48 Q54 44 62 44 L98 44 Q106 44 110 48 L122 82 Z" fill="#FFFFFF" stroke="#433831" stroke-width="4"/>
      <rect x="22" y="78" width="116" height="40" rx="14" fill="#3E4452" stroke="#2D313B" stroke-width="4"/>
      <rect x="24" y="78" width="112" height="16" rx="6" fill="#FFFFFF"/>
      <rect x="52" y="52" width="24" height="20" rx="4" fill="#BCE3FF"/>
      <rect x="84" y="52" width="24" height="20" rx="4" fill="#BCE3FF"/>
      <circle cx="48" cy="118" r="16" fill="#3D3A4B"/>
      <circle cx="48" cy="118" r="7" fill="#E2E8F0"/>
      <circle cx="112" cy="118" r="16" fill="#3D3A4B"/>
      <circle cx="112" cy="118" r="7" fill="#E2E8F0"/>
      <circle cx="30" cy="94" r="5" fill="#FFD166"/>
      <circle cx="130" cy="94" r="5" fill="#FFD166"/>
    </svg>`,
  fireTruck: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <rect x="34" y="36" width="64" height="12" rx="5" fill="#E2E8F0" stroke="#94A3B8" stroke-width="3"/>
      <line x1="46" y1="36" x2="46" y2="48" stroke="#94A3B8" stroke-width="3"/>
      <line x1="62" y1="36" x2="62" y2="48" stroke="#94A3B8" stroke-width="3"/>
      <line x1="78" y1="36" x2="78" y2="48" stroke="#94A3B8" stroke-width="3"/>
      <rect x="104" y="42" width="14" height="10" rx="4" fill="#FFBE0B"/>
      <path d="M22 66 Q22 52 36 52 L116 52 Q132 52 136 74 L138 116 Q138 122 130 122 L28 122 Q22 122 22 114 Z" fill="#FF595E" stroke="#C93B40" stroke-width="4"/>
      <rect x="92" y="60" width="32" height="26" rx="6" fill="#BCE3FF"/>
      <rect x="34" y="88" width="46" height="10" rx="4" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="48" cy="122" r="16" fill="#3D3A4B"/>
      <circle cx="48" cy="122" r="7" fill="#E2E8F0"/>
      <circle cx="112" cy="122" r="16" fill="#3D3A4B"/>
      <circle cx="112" cy="122" r="7" fill="#E2E8F0"/>
    </svg>`,
  train: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="48" width="124" height="66" rx="18" fill="#52B788" stroke="#3B936B" stroke-width="4"/>
      <rect x="18" y="84" width="124" height="14" fill="#FFD166"/>
      <rect x="32" y="60" width="24" height="20" rx="5" fill="#E6F6FF"/>
      <rect x="64" y="60" width="24" height="20" rx="5" fill="#E6F6FF"/>
      <rect x="96" y="60" width="32" height="20" rx="5" fill="#E6F6FF"/>
      <circle cx="44" cy="116" r="12" fill="#3D3A4B"/>
      <circle cx="78" cy="116" r="12" fill="#3D3A4B"/>
      <circle cx="116" cy="116" r="12" fill="#3D3A4B"/>
      <rect x="52" y="38" width="56" height="10" rx="4" fill="#74C69D"/>
    </svg>`,
  ant: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(80, 95) scale(0.56) translate(-80, -80)">
        <circle cx="46" cy="84" r="20" fill="#7F5539"/>
        <circle cx="80" cy="84" r="15" fill="#9C6644"/>
        <circle cx="112" cy="78" r="18" fill="#7F5539"/>
        <circle cx="118" cy="73" r="4" fill="#FFFFFF"/>
        <circle cx="119" cy="73" r="2" fill="#222"/>
        <path d="M116 60 Q124 44 134 46" fill="none" stroke="#582F0E" stroke-width="4" stroke-linecap="round"/>
        <path d="M108 60 Q112 42 122 40" fill="none" stroke="#582F0E" stroke-width="4" stroke-linecap="round"/>
        <path d="M72 98 L62 120 M80 98 L80 122 M88 98 L98 120" stroke="#582F0E" stroke-width="5" stroke-linecap="round"/>
      </g>
    </svg>`,
  watermelon: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <circle cx="80" cy="82" r="54" fill="#40916C" stroke="#2D6A4F" stroke-width="4"/>
      <path d="M55 34 Q46 82 55 130" fill="none" stroke="#1B4332" stroke-width="8" stroke-linecap="round"/>
      <path d="M80 28 Q74 82 80 136" fill="none" stroke="#1B4332" stroke-width="8" stroke-linecap="round"/>
      <path d="M105 34 Q114 82 105 130" fill="none" stroke="#1B4332" stroke-width="8" stroke-linecap="round"/>
      <path d="M74 28 Q80 16 90 18" fill="none" stroke="#52B788" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  strawberry: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(80, 95) scale(0.65) translate(-80, -80)">
        <path d="M80 136 C44 126 32 82 44 54 C54 38 106 38 116 54 C128 82 116 126 80 136 Z" fill="#FF595E"/>
        <path d="M54 50 L68 34 L80 46 L92 34 L106 50 L80 56 Z" fill="#52B788"/>
        <circle cx="64" cy="74" r="3.5" fill="#FFE66D"/>
        <circle cx="94" cy="74" r="3.5" fill="#FFE66D"/>
        <circle cx="80" cy="92" r="3.5" fill="#FFE66D"/>
        <circle cx="68" cy="108" r="3.5" fill="#FFE66D"/>
        <circle cx="92" cy="108" r="3.5" fill="#FFE66D"/>
      </g>
    </svg>`,
  truck: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="48" width="76" height="58" rx="10" fill="#FFBE0B" stroke="#E09F00" stroke-width="4"/>
      <path d="M94 64 L124 64 Q138 64 140 82 L140 106 L94 106 Z" fill="#FB8500" stroke="#D97200" stroke-width="4"/>
      <rect x="104" y="72" width="24" height="18" rx="4" fill="#E0F4FF"/>
      <circle cx="44" cy="112" r="16" fill="#3D3A4B"/>
      <circle cx="44" cy="112" r="7" fill="#E2E8F0"/>
      <circle cx="118" cy="112" r="16" fill="#3D3A4B"/>
      <circle cx="118" cy="112" r="7" fill="#E2E8F0"/>
    </svg>`,
  balloon: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <path d="M80 106 Q72 126 86 142" fill="none" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="80" cy="64" rx="32" ry="38" fill="#FF9AA2"/>
      <ellipse cx="68" cy="50" rx="8" ry="13" transform="rotate(-20 68 50)" fill="#FFFFFF" opacity="0.5"/>
      <polygon points="75,101 85,101 80,108" fill="#FF9AA2"/>
    </svg>`,
  whale: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <path d="M74 38 Q66 20 52 24" fill="none" stroke="#74C0FC" stroke-width="5" stroke-linecap="round"/>
      <path d="M82 38 Q90 20 104 24" fill="none" stroke="#74C0FC" stroke-width="5" stroke-linecap="round"/>
      <path d="M24 88 C24 54 62 44 96 52 C122 58 134 78 134 94 C134 114 110 124 72 124 C42 124 24 110 24 88 Z" fill="#4DABF7"/>
      <path d="M132 92 L150 74 L146 96 L152 112 Z" fill="#339AF0"/>
      <path d="M44 116 Q80 128 118 110 L110 120 Q74 128 44 116 Z" fill="#E7F5FF"/>
      <circle cx="52" cy="84" r="5" fill="#212529"/>
      <circle cx="50" cy="82" r="2" fill="#FFFFFF"/>
    </svg>`,
  smallFish: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(80, 88) scale(0.62) translate(-80, -80)">
        <polygon points="112,80 140,60 136,100" fill="#FFD166"/>
        <ellipse cx="76" cy="80" rx="40" ry="26" fill="#FF9F68"/>
        <circle cx="54" cy="74" r="5" fill="#212529"/>
        <circle cx="52" cy="72" r="2" fill="#FFFFFF"/>
      </g>
    </svg>`,
  cheetah: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 88 Q10 74 22 62" fill="none" stroke="#F4B942" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="74" cy="88" rx="40" ry="22" fill="#FFD166"/>
      <circle cx="116" cy="64" r="20" fill="#FFD166"/>
      <circle cx="106" cy="46" r="7" fill="#F4B942"/>
      <circle cx="126" cy="46" r="7" fill="#F4B942"/>
      <circle cx="122" cy="62" r="4" fill="#3D3A4B"/>
      <circle cx="62" cy="84" r="4" fill="#8C5A1E"/>
      <circle cx="78" cy="92" r="4" fill="#8C5A1E"/>
      <circle cx="92" cy="82" r="4" fill="#8C5A1E"/>
      <path d="M46 106 L34 132 M64 106 L58 134 M92 106 L104 132 M104 102 L124 126" stroke="#F4B942" stroke-width="9" stroke-linecap="round"/>
    </svg>`,
  turtle: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="124" cy="88" rx="16" ry="13" fill="#8CD790"/>
      <circle cx="128" cy="84" r="3.5" fill="#2D4739"/>
      <path d="M36 96 C36 56 108 56 108 96 Z" fill="#52B788" stroke="#2D6A4F" stroke-width="4"/>
      <path d="M56 76 L72 64 L88 76 L72 88 Z" fill="#74C69D"/>
      <ellipse cx="50" cy="108" rx="10" ry="12" fill="#8CD790"/>
      <ellipse cx="94" cy="108" rx="10" ry="12" fill="#8CD790"/>
      <rect x="30" y="94" width="82" height="10" rx="5" fill="#D8F3DC"/>
    </svg>`,
  shinkansen: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 106 L18 68 Q18 54 36 54 L104 54 Q138 56 146 96 Q148 106 134 106 Z" fill="#FFFFFF" stroke="#339AF0" stroke-width="4"/>
      <path d="M18 88 L142 88" stroke="#339AF0" stroke-width="10"/>
      <rect x="34" y="64" width="18" height="14" rx="4" fill="#74C0FC"/>
      <rect x="60" y="64" width="18" height="14" rx="4" fill="#74C0FC"/>
      <rect x="86" y="64" width="18" height="14" rx="4" fill="#74C0FC"/>
      <path d="M112 66 Q128 68 134 80 L112 80 Z" fill="#334155"/>
      <circle cx="44" cy="112" r="9" fill="#475569"/>
      <circle cx="106" cy="112" r="9" fill="#475569"/>
    </svg>`,
  bicycle: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <circle cx="44" cy="104" r="24" fill="none" stroke="#475569" stroke-width="6"/>
      <circle cx="116" cy="104" r="24" fill="none" stroke="#475569" stroke-width="6"/>
      <path d="M44 104 L72 68 L104 68 L82 104 Z" fill="none" stroke="#FF7B54" stroke-width="6" stroke-linejoin="round"/>
      <line x1="104" y1="68" x2="116" y2="104" stroke="#FF7B54" stroke-width="6" stroke-linecap="round"/>
      <line x1="62" y1="58" x2="78" y2="58" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
      <path d="M98 54 L112 54" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
      <line x1="104" y1="68" x2="100" y2="54" stroke="#94A3B8" stroke-width="5"/>
    </svg>`,
  rocket: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <g transform="rotate(90 80 80)">
        <path d="M80 18 C104 42 108 82 100 112 L60 112 C52 82 56 42 80 18 Z" fill="#FFFFFF" stroke="#FF6B6B" stroke-width="4"/>
        <path d="M80 18 C92 30 98 44 101 56 L59 56 C62 44 68 30 80 18 Z" fill="#FF6B6B"/>
        <polygon points="58,92 38,118 60,112" fill="#4DABF7"/>
        <polygon points="102,92 122,118 100,112" fill="#4DABF7"/>
        <circle cx="80" cy="76" r="13" fill="#A5D8FF" stroke="#339AF0" stroke-width="4"/>
        <polygon points="68,114 92,114 80,142" fill="#FFD166"/>
      </g>
    </svg>`,
  snail: `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 114 Q76 118 124 104 Q138 100 134 90 Q128 84 116 92 Q100 104 34 104 Z" fill="#B7E4C7" stroke="#74C69D" stroke-width="3"/>
      <line x1="126" y1="88" x2="134" y2="70" stroke="#74C69D" stroke-width="4" stroke-linecap="round"/>
      <line x1="118" y1="88" x2="120" y2="68" stroke="#74C69D" stroke-width="4" stroke-linecap="round"/>
      <circle cx="134" cy="70" r="4" fill="#2D6A4F"/>
      <circle cx="120" cy="68" r="4" fill="#2D6A4F"/>
      <circle cx="72" cy="82" r="28" fill="#F4A261" stroke="#E76F51" stroke-width="4"/>
      <path d="M72 82 m-14 0 a 14 14 0 1 0 28 0 a 10 10 0 1 0 -20 0" fill="none" stroke="#FFF3E0" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
};

// パズル用シルエット＆カラー共通ジオメトリ（シルエットとカラーが100%一致）
function makePuzzlePair(colorSvg, silhouettePathD, viewBox = '0 0 140 140') {
  return {
    colorSvg: `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${colorSvg}</svg>`,
    silhouetteSvg: `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg"><path d="${silhouettePathD}" fill="#3D3A4B"/></svg>`,
  };
}

const PUZZLE_SHAPES = {
  star: makePuzzlePair(
    `<path d="M70 12 L87 48 L127 53 L98 80 L105 120 L70 101 L35 120 L42 80 L13 53 L53 48 Z" fill="#FFD166" stroke="#F4A261" stroke-width="5" stroke-linejoin="round"/>
     <circle cx="58" cy="68" r="4.5" fill="#433831"/><circle cx="82" cy="68" r="4.5" fill="#433831"/>
     <path d="M62 80 Q70 87 78 80" fill="none" stroke="#433831" stroke-width="4" stroke-linecap="round"/>`,
    'M70 12 L87 48 L127 53 L98 80 L105 120 L70 101 L35 120 L42 80 L13 53 L53 48 Z'
  ),
  heart: makePuzzlePair(
    `<path d="M70 120 C70 120 18 88 18 52 C18 32 34 20 50 20 C60 20 67 26 70 33 C73 26 80 20 90 20 C106 20 122 32 122 52 C122 88 70 120 70 120 Z" fill="#FF758F" stroke="#E05772" stroke-width="5" stroke-linejoin="round"/>
     <circle cx="54" cy="56" r="4.5" fill="#433831"/><circle cx="86" cy="56" r="4.5" fill="#433831"/>
     <path d="M62 70 Q70 78 78 70" fill="none" stroke="#433831" stroke-width="4" stroke-linecap="round"/>`,
    'M70 120 C70 120 18 88 18 52 C18 32 34 20 50 20 C60 20 67 26 70 33 C73 26 80 20 90 20 C106 20 122 32 122 52 C122 88 70 120 70 120 Z'
  ),
  moon: makePuzzlePair(
    `<path d="M96 20 C58 20 30 48 30 82 C30 112 58 128 96 120 C70 112 62 92 62 72 C62 46 74 30 96 20 Z" fill="#A5D8FF" stroke="#4DABF7" stroke-width="5" stroke-linejoin="round"/>`,
    'M96 20 C58 20 30 48 30 82 C30 112 58 128 96 120 C70 112 62 92 62 72 C62 46 74 30 96 20 Z'
  ),
  apple: makePuzzlePair(
    `<path d="M70 40 C52 30 24 40 24 72 C24 106 46 124 62 122 C67 121 70 118 70 118 C70 118 73 121 78 122 C94 124 116 106 116 72 C116 40 88 30 70 40 Z" fill="#FF595E" stroke="#D94348" stroke-width="4"/>
     <path d="M70 40 Q74 20 88 18" fill="none" stroke="#6F4E37" stroke-width="6" stroke-linecap="round"/>
     <ellipse cx="86" cy="24" rx="14" ry="7" transform="rotate(-24 86 24)" fill="#52B788"/>`,
    'M70 40 C52 30 24 40 24 72 C24 106 46 124 62 122 C67 121 70 118 70 118 C70 118 73 121 78 122 C94 124 116 106 116 72 C116 40 88 30 70 40 Z'
  ),
  banana: makePuzzlePair(
    `<path d="M30 98 C56 122 106 108 118 46 C120 34 108 26 102 36 C90 76 62 92 34 84 C24 82 22 92 30 98 Z" fill="#FFE066" stroke="#F4B942" stroke-width="4" stroke-linejoin="round"/>`,
    'M30 98 C56 122 106 108 118 46 C120 34 108 26 102 36 C90 76 62 92 34 84 C24 82 22 92 30 98 Z'
  ),
  pineapple: makePuzzlePair(
    `<path d="M52 44 L44 18 L64 32 L70 14 L76 32 L96 18 L88 44 Z" fill="#52B788"/>
     <ellipse cx="70" cy="84" rx="34" ry="42" fill="#FFB703" stroke="#E09F00" stroke-width="4"/>
     <path d="M46 66 L94 102 M46 102 L94 66" stroke="#FB8500" stroke-width="4" stroke-linecap="round" opacity="0.55"/>`,
    'M52 44 L44 18 L64 32 L70 14 L76 32 L96 18 L88 44 C100 54 104 68 104 84 C104 108 88 126 70 126 C52 126 36 108 36 84 C36 68 40 54 52 44 Z'
  ),
  car: makePuzzlePair(
    `<path d="M22 96 L22 72 L40 48 L96 48 L114 72 L122 76 L122 96 Z" fill="#FF6B6B" stroke="#D94B4B" stroke-width="4" stroke-linejoin="round"/>
     <rect x="46" y="54" width="22" height="18" rx="3" fill="#E6F6FF"/>
     <rect x="74" y="54" width="22" height="18" rx="3" fill="#E6F6FF"/>
     <circle cx="44" cy="100" r="14" fill="#3D3A4B"/><circle cx="44" cy="100" r="6" fill="#FFFFFF"/>
     <circle cx="98" cy="100" r="14" fill="#3D3A4B"/><circle cx="98" cy="100" r="6" fill="#FFFFFF"/>`,
    'M22 96 L22 72 L40 48 L96 48 L114 72 L122 76 L122 96 L112 96 A14 14 0 0 1 84 96 L58 96 A14 14 0 0 1 30 96 Z'
  ),
  boat: makePuzzlePair(
    `<path d="M68 20 L68 84 L112 84 Z" fill="#FFBE0B"/>
     <path d="M62 32 L62 84 L32 84 Z" fill="#FF9AA2"/>
     <path d="M20 90 L120 90 L104 118 L36 118 Z" fill="#4DABF7" stroke="#228BE6" stroke-width="4" stroke-linejoin="round"/>`,
    'M68 20 L112 84 L68 84 L68 90 L120 90 L104 118 L36 118 L20 90 L62 90 L62 84 L32 84 L62 32 Z'
  ),
  plane: makePuzzlePair(
    `<path d="M18 74 L56 66 L74 22 L92 22 L84 66 L124 66 L124 82 L84 82 L92 120 L74 120 L56 82 L18 74 Z" fill="#74C0FC" stroke="#339AF0" stroke-width="4" stroke-linejoin="round"/>`,
    'M18 74 L56 66 L74 22 L92 22 L84 66 L124 66 L124 82 L84 82 L92 120 L74 120 L56 82 L18 74 Z'
  ),
};

/* --------------------------------------------------------------------------
   9つのミニゲーム一覧データ（ホーム3×3グリッド）
   -------------------------------------------------------------------------- */
const MINI_GAMES_DATA = [
  // 上段：0〜1歳向け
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

  // 中段：1〜2歳向け
  {
    id: 'rainbow_car',
    ageGroup: 1,
    title: 'ゆびで虹と車',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 72 Q44 26 88 46" fill="none" stroke="#FF8FA3" stroke-width="10" stroke-linecap="round"/>
        <path d="M12 78 Q44 32 88 52" fill="none" stroke="#FFD166" stroke-width="8" stroke-linecap="round"/>
        <path d="M12 84 Q44 38 88 58" fill="none" stroke="#74C0FC" stroke-width="8" stroke-linecap="round"/>
        <rect x="44" y="42" width="38" height="20" rx="8" fill="#FF6B6B"/>
        <rect x="52" y="32" width="22" height="14" rx="5" fill="#FFE6EB"/>
        <circle cx="52" cy="64" r="7" fill="#3D3A4B"/>
        <circle cx="74" cy="64" r="7" fill="#3D3A4B"/>
      </svg>`,
  },
  {
    id: 'leaves_petals',
    ageGroup: 1,
    title: 'おちばと花びら',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M28 66 Q16 32 48 26 Q56 54 28 66 Z" fill="#FF9AA2"/>
        <path d="M64 78 Q50 48 80 42 Q88 68 64 78 Z" fill="#F4A261"/>
        <path d="M58 26 Q72 14 84 26 Q72 38 58 26 Z" fill="#FFB7C5"/>
        <path d="M18 46 Q34 36 48 48" fill="none" stroke="#8CE0C4" stroke-width="4" stroke-linecap="round"/>
        <path d="M30 82 Q52 72 72 82" fill="none" stroke="#8CE0C4" stroke-width="4" stroke-linecap="round"/>
      </svg>`,
  },
  {
    id: 'encyclopedia',
    ageGroup: 1,
    title: 'どうぶつ・のりもの',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="18" width="72" height="64" rx="14" fill="#FFF3DC" stroke="#F4A261" stroke-width="4"/>
        <circle cx="38" cy="44" r="14" fill="#E6AE75"/>
        <ellipse cx="26" cy="46" rx="5" ry="10" fill="#C68B59"/>
        <ellipse cx="50" cy="46" rx="5" ry="10" fill="#C68B59"/>
        <circle cx="34" cy="42" r="2.5" fill="#433831"/>
        <circle cx="42" cy="42" r="2.5" fill="#433831"/>
        <rect x="52" y="54" width="26" height="16" rx="6" fill="#FF595E"/>
        <circle cx="58" cy="72" r="5" fill="#3D3A4B"/>
        <circle cx="72" cy="72" r="5" fill="#3D3A4B"/>
      </svg>`,
  },

  // 下段：2〜3歳向け
  {
    id: 'seesaw',
    ageGroup: 2,
    title: 'どっちがおもい？',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <polygon points="50,58 34,84 66,84" fill="#94A3B8"/>
        <g transform="rotate(-14 50 58)">
          <rect x="12" y="53" width="76" height="10" rx="5" fill="#F4A261"/>
          <circle cx="24" cy="40" r="14" fill="#A6D5EE"/>
          <circle cx="76" cy="46" r="7" fill="#FF758F"/>
        </g>
      </svg>`,
  },
  {
    id: 'race',
    ageGroup: 2,
    title: 'どっちがはやい？',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="24" width="76" height="54" rx="12" fill="#FFE6B3"/>
        <line x1="16" y1="51" x2="84" y2="51" stroke="#E0A96D" stroke-width="3" stroke-dasharray="6 4"/>
        <circle cx="68" cy="38" r="11" fill="#FFD166"/>
        <path d="M18 38 L48 38" stroke="#FF7B54" stroke-width="4" stroke-linecap="round"/>
        <path d="M26 65 C26 53 48 53 48 65 Z" fill="#52B788"/>
      </svg>`,
  },
  {
    id: 'puzzle',
    ageGroup: 2,
    title: 'シルエットパズル',
    /* TODO: 画像・音声差し替え用パス */
    iconPath: null,
    iconSvg: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="16" width="32" height="32" rx="8" fill="#3D3A4B"/>
        <path d="M30 22 L33 28 L40 29 L35 34 L36 41 L30 37 L24 41 L25 34 L20 29 L27 28 Z" fill="#FFFFFF" opacity="0.3"/>
        <rect x="54" y="16" width="32" height="32" rx="8" fill="#FFD166"/>
        <path d="M70 22 L73 28 L80 29 L75 34 L76 41 L70 37 L64 41 L65 34 L60 29 L67 28 Z" fill="#FFFFFF"/>
        <rect x="34" y="54" width="32" height="32" rx="8" fill="#FF9AA2"/>
        <circle cx="50" cy="70" r="9" fill="#FFFFFF"/>
      </svg>`,
  },
];

/* --------------------------------------------------------------------------
   各ミニゲーム用詳細データ（GAME_CONFIG）
   -------------------------------------------------------------------------- */
const GAME_CONFIG = {
  bubbles: {
    // ドレミファソラシド (C4〜C5)
    scaleNotes: [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25],
    palette: ['#FF9AA2', '#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5EAD7', '#C7CEEA', '#A0E7E5'],
    /* TODO: 画像・音声差し替え用パス */
    mascotImagePath: null,
    mascotSvg: SVG_ILLUSTRATIONS.bearOpen,
  },

  peekaboo: {
    /* TODO: 画像・音声差し替え用パス */
    animals: [
      {
        id: 'bear',
        name: 'クマさん',
        bgColor: '#FFF1E6',
        speechWait: 'いない いない…',
        speechOpen: 'ばあ！',
        voiceOpen: 'いないいない、ばあ！',
        svgClosed: SVG_ILLUSTRATIONS.bearClosed,
        svgOpen: SVG_ILLUSTRATIONS.bearOpen,
        imagePath: null,
        audioPath: null,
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
        audioPath: null,
      },
      {
        id: 'cat',
        name: 'ネコちゃん',
        bgColor: '#FFF6DB',
        speechWait: 'いない いない…',
        speechOpen: 'ばあ！',
        voiceOpen: 'いないいない、ばあ！にゃあ',
        svgClosed: SVG_ILLUSTRATIONS.catClosed,
        svgOpen: SVG_ILLUSTRATIONS.catOpen,
        imagePath: null,
        audioPath: null,
      },
      {
        id: 'panda',
        name: 'パンダさん',
        bgColor: '#EAF7F0',
        speechWait: 'いない いない…',
        speechOpen: 'ばあ！',
        voiceOpen: 'いないいない、ばあ！',
        svgClosed: SVG_ILLUSTRATIONS.pandaClosed,
        svgOpen: SVG_ILLUSTRATIONS.pandaOpen,
        imagePath: null,
        audioPath: null,
      },
      {
        id: 'frog',
        name: 'カエルさん',
        bgColor: '#E7F9E9',
        speechWait: 'いない いない…',
        speechOpen: 'ばあ！',
        voiceOpen: 'いないいない、ばあ！けろけろ',
        svgClosed: SVG_ILLUSTRATIONS.frogClosed,
        svgOpen: SVG_ILLUSTRATIONS.frogOpen,
        imagePath: null,
        audioPath: null,
      },
    ],
  },

  kaleidoscope: {
    // 優しいオルゴール和音（ペンタトニック）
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

  rainbowCar: {
    rainbowColors: ['#FF6B6B', '#FFA94D', '#FFD43B', '#69DB7C', '#4DABF7', '#B197FC'],
    /* TODO: 画像・音声差し替え用パス */
    cars: [
      {
        id: 'red_car',
        color: '#FF6B6B',
        roofColor: '#FFE3E3',
        imagePath: null,
        audioPath: null,
      },
      {
        id: 'yellow_bus',
        color: '#FCC419',
        roofColor: '#FFF3BF',
        imagePath: null,
        audioPath: null,
      },
      {
        id: 'mint_car',
        color: '#38D9A9',
        roofColor: '#C3FAE8',
        imagePath: null,
        audioPath: null,
      },
    ],
  },

  leavesPetals: {
    chimeNotes: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5],
    /* TODO: 画像・音声差し替え用パス */
    types: [
      { kind: 'petal', color: '#FFB7C5', accent: '#FF8FA3', size: 18, imagePath: null },
      { kind: 'petal', color: '#FFD6E0', accent: '#FF9EBB', size: 15, imagePath: null },
      { kind: 'leaf', color: '#F4A261', accent: '#E76F51', size: 22, imagePath: null },
      { kind: 'leaf', color: '#E9C46A', accent: '#D4A33B', size: 20, imagePath: null },
      { kind: 'leaf', color: '#95D5B2', accent: '#52B788', size: 19, imagePath: null },
    ],
  },

  encyclopedia: {
    /* TODO: 画像・音声差し替え用パス */
    items: [
      {
        id: 'dog',
        name: 'イヌ',
        soundText: 'ワンワン！',
        speech: 'ワンワン！イヌだね',
        fxType: 'dog',
        svg: SVG_ILLUSTRATIONS.dog,
        imagePath: null,
        audioPath: null,
      },
      {
        id: 'cat',
        name: 'ネコ',
        soundText: 'ニャーニャー！',
        speech: 'ニャーニャー！ネコちゃんだよ',
        fxType: 'cat',
        svg: SVG_ILLUSTRATIONS.cat,
        imagePath: null,
        audioPath: null,
      },
      {
        id: 'elephant',
        name: 'ゾウ',
        soundText: 'パオーン！',
        speech: 'パオーン！ゾウさんだよ',
        fxType: 'elephant',
        svg: SVG_ILLUSTRATIONS.elephant,
        imagePath: null,
        audioPath: null,
      },
      {
        id: 'police',
        name: 'パトカー',
        soundText: 'ピーポーピーポー！',
        speech: 'ピーポーピーポー！パトカーだよ',
        fxType: 'police',
        svg: SVG_ILLUSTRATIONS.policeCar,
        imagePath: null,
        audioPath: null,
      },
      {
        id: 'firetruck',
        name: 'しょうぼうしゃ',
        soundText: 'ウーカンカン！',
        speech: 'ウーカンカン！しょうぼうしゃだよ',
        fxType: 'firetruck',
        svg: SVG_ILLUSTRATIONS.fireTruck,
        imagePath: null,
        audioPath: null,
      },
      {
        id: 'train',
        name: 'でんしゃ',
        soundText: 'ガタンゴトン！',
        speech: 'ガタンゴトン！でんしゃだよ',
        fxType: 'train',
        svg: SVG_ILLUSTRATIONS.train,
        imagePath: null,
        audioPath: null,
      },
    ],
  },

  seesaw: {
    /* TODO: 画像・音声差し替え用パス */
    pairs: [
      {
        id: 'elephant_ant',
        heavy: { label: 'ゾウ', weight: 100, svg: SVG_ILLUSTRATIONS.elephant, imagePath: null },
        light: { label: 'アリ', weight: 1, svg: SVG_ILLUSTRATIONS.ant, imagePath: null },
      },
      {
        id: 'watermelon_strawberry',
        heavy: { label: 'スイカ', weight: 60, svg: SVG_ILLUSTRATIONS.watermelon, imagePath: null },
        light: { label: 'イチゴ', weight: 2, svg: SVG_ILLUSTRATIONS.strawberry, imagePath: null },
      },
      {
        id: 'truck_balloon',
        heavy: { label: 'トラック', weight: 120, svg: SVG_ILLUSTRATIONS.truck, imagePath: null },
        light: { label: 'ふうせん', weight: 1, svg: SVG_ILLUSTRATIONS.balloon, imagePath: null },
      },
      {
        id: 'whale_fish',
        heavy: { label: 'クジラ', weight: 150, svg: SVG_ILLUSTRATIONS.whale, imagePath: null },
        light: { label: 'さかな', weight: 3, svg: SVG_ILLUSTRATIONS.smallFish, imagePath: null },
      },
    ],
  },

  race: {
    /* TODO: 画像・音声差し替え用パス */
    pairs: [
      {
        id: 'cheetah_turtle',
        fast: { label: 'チーター', durationMs: 1200, svg: SVG_ILLUSTRATIONS.cheetah, imagePath: null },
        slow: { label: 'カメ', durationMs: 4600, svg: SVG_ILLUSTRATIONS.turtle, imagePath: null },
      },
      {
        id: 'shinkansen_bicycle',
        fast: { label: 'しんかんせん', durationMs: 1100, svg: SVG_ILLUSTRATIONS.shinkansen, imagePath: null },
        slow: { label: 'じてんしゃ', durationMs: 3900, svg: SVG_ILLUSTRATIONS.bicycle, imagePath: null },
      },
      {
        id: 'rocket_snail',
        fast: { label: 'ロケット', durationMs: 950, svg: SVG_ILLUSTRATIONS.rocket, imagePath: null },
        slow: { label: 'かたつむり', durationMs: 5000, svg: SVG_ILLUSTRATIONS.snail, imagePath: null },
      },
    ],
  },

  puzzle: {
    /* TODO: 画像・音声差し替え用パス */
    stages: [
      {
        id: 'shapes',
        items: [
          { id: 'star', label: 'ほし', ...PUZZLE_SHAPES.star, imagePath: null },
          { id: 'heart', label: 'ハート', ...PUZZLE_SHAPES.heart, imagePath: null },
          { id: 'moon', label: 'おつきさま', ...PUZZLE_SHAPES.moon, imagePath: null },
        ],
      },
      {
        id: 'fruits',
        items: [
          { id: 'apple', label: 'リンゴ', ...PUZZLE_SHAPES.apple, imagePath: null },
          { id: 'banana', label: 'バナナ', ...PUZZLE_SHAPES.banana, imagePath: null },
          { id: 'pineapple', label: 'パイナップル', ...PUZZLE_SHAPES.pineapple, imagePath: null },
        ],
      },
      {
        id: 'vehicles',
        items: [
          { id: 'car', label: 'くるま', ...PUZZLE_SHAPES.car, imagePath: null },
          { id: 'boat', label: 'ふね', ...PUZZLE_SHAPES.boat, imagePath: null },
          { id: 'plane', label: 'ひこうき', ...PUZZLE_SHAPES.plane, imagePath: null },
        ],
      },
    ],
  },
};

/* ==========================================================================
   2. 永続ストレージ管理 (localStorage)
   ========================================================================== */
const StorageManager = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(APP_SETTINGS_DEFAULTS);
      const parsed = JSON.parse(raw);
      return {
        isMuted: Boolean(parsed.isMuted),
        playCounts: parsed.playCounts && typeof parsed.playCounts === 'object' ? parsed.playCounts : {},
      };
    } catch {
      return structuredClone(APP_SETTINGS_DEFAULTS);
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
   3. オンメモリ Web Audio & Web Speech エンジン
   ========================================================================== */
const AudioEngine = (() => {
  let ctx = null;
  let jaVoice = null;

  function ensureContext() {
    if (appState.isMuted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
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
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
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
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    unlock() {
      ensureContext();
    },

    stopSpeech() {
      if ('speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // ignore
        }
      }
    },

    speak(text, { pitch = 1.15, rate = 0.96, interrupt = true } = {}) {
      if (appState.isMuted) return;
      if (!('speechSynthesis' in window)) return;
      try {
        if (interrupt) window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'ja-JP';
        if (jaVoice) utter.voice = jaVoice;
        utter.pitch = pitch;
        utter.rate = rate;
        utter.volume = 0.95;
        window.speechSynthesis.speak(utter);
      } catch {
        // ignore speech failure on restricted platforms
      }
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

    playWindBell(freq) {
      playTone(freq, 0.5, 'sine', 0.13);
      playTone(freq * 1.5, 0.35, 'sine', 0.06, 0.04);
    },

    playPeekabooPop() {
      playGlide(392, 784, 0.16, 'sine', 0.22, 0);
      playTone(1046.5, 0.32, 'triangle', 0.16, 0.12);
    },

    playCarHorn() {
      playTone(440, 0.12, 'triangle', 0.18, 0);
      playTone(554.37, 0.18, 'triangle', 0.18, 0.14);
    },

    playHeavyThud() {
      playGlide(120, 40, 0.38, 'sine', 0.42, 0);
      playGlide(90, 34, 0.32, 'triangle', 0.25, 0);
    },

    playLightFloat() {
      playGlide(440, 880, 0.28, 'sine', 0.16, 0);
      playTone(1174.66, 0.25, 'sine', 0.12, 0.12);
    },

    playStartWhistle() {
      playTone(880, 0.18, 'sine', 0.18, 0);
      playTone(1174.66, 0.32, 'sine', 0.2, 0.2);
    },

    playGoalFanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => playTone(n, 0.28, 'triangle', 0.18, idx * 0.09));
    },

    playPinPon() {
      playTone(880, 0.22, 'sine', 0.22, 0);
      playTone(1174.66, 0.42, 'sine', 0.24, 0.16);
    },

    playEncyclopediaFx(fxType) {
      switch (fxType) {
        case 'dog':
          playGlide(340, 220, 0.12, 'triangle', 0.22, 0);
          playGlide(370, 230, 0.14, 'triangle', 0.22, 0.16);
          break;
        case 'cat':
          playGlide(560, 820, 0.16, 'sine', 0.18, 0);
          playGlide(820, 480, 0.26, 'sine', 0.18, 0.16);
          break;
        case 'elephant':
          playGlide(220, 460, 0.28, 'sawtooth', 0.1, 0);
          playGlide(460, 320, 0.24, 'triangle', 0.15, 0.26);
          break;
        case 'police':
          playTone(784, 0.22, 'sine', 0.18, 0);
          playTone(622.25, 0.22, 'sine', 0.18, 0.22);
          playTone(784, 0.22, 'sine', 0.18, 0.44);
          break;
        case 'firetruck':
          playGlide(480, 680, 0.26, 'sine', 0.16, 0);
          playTone(1046.5, 0.12, 'triangle', 0.2, 0.28);
          playTone(1046.5, 0.16, 'triangle', 0.2, 0.42);
          break;
        case 'train':
          playTone(587.33, 0.18, 'triangle', 0.18, 0);
          playTone(440, 0.28, 'triangle', 0.18, 0.2);
          break;
        default:
          playTone(660, 0.25, 'sine', 0.18, 0);
      }
    },
  };
})();

/* ==========================================================================
   4. ミニゲーム実装モジュール（9本）
   ========================================================================== */

// --------------------------------------------------------------------------
// Game 1: どこでもシャボン玉＆音遊び (0〜1歳)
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

  // 初期シャボン玉をふわっと出す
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

  // マルチタッチ対応: pointerdownは指ごとに発火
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
      p.vy -= 0.03; // ふわふわ上昇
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

        // ハイライト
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
// Game 2: いないいないばあ！ (0〜1歳)
// --------------------------------------------------------------------------
function mountPeekabooGame(stage) {
  const animals = GAME_CONFIG.peekaboo.animals;
  let animalIdx = 0;
  let isOpen = false;
  let lockedUntil = 0;

  stage.innerHTML = `
    <div class="stage-peekaboo">
      <div class="peekaboo-character-wrap"></div>
      <div class="peekaboo-speech"></div>
    </div>
  `;

  const wrap = stage.querySelector('.stage-peekaboo');
  const charBox = stage.querySelector('.peekaboo-character-wrap');
  const speechBox = stage.querySelector('.peekaboo-speech');

  function render() {
    const animal = animals[animalIdx];
    wrap.style.backgroundColor = animal.bgColor;
    charBox.innerHTML = isOpen ? animal.svgOpen : animal.svgClosed;
    charBox.classList.toggle('is-open', isOpen);
    speechBox.textContent = isOpen ? animal.speechOpen : animal.speechWait;
  }
  render();

  const onTap = () => {
    AudioEngine.unlock();
    const now = performance.now();
    if (now < lockedUntil) return;
    lockedUntil = now + 380;

    if (!isOpen) {
      isOpen = true;
      render();
      AudioEngine.playPeekabooPop();
      AudioEngine.speak(animals[animalIdx].voiceOpen, { pitch: 1.25, rate: 0.95 });
    } else {
      isOpen = false;
      animalIdx = (animalIdx + 1) % animals.length;
      render();
      AudioEngine.playBell(523.25);
      AudioEngine.speak('いないいない…', { pitch: 1.15, rate: 0.9 });
    }
  };

  wrap.addEventListener('pointerdown', onTap);

  return () => {
    wrap.removeEventListener('pointerdown', onTap);
    AudioEngine.stopSpeech();
  };
}

// --------------------------------------------------------------------------
// Game 3: おととひかりの万華鏡 (0〜1歳)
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
// Game 4: ゆびでなぞって虹と車 (1〜2歳)
// --------------------------------------------------------------------------
function mountRainbowCarGame(stage) {
  stage.innerHTML = `
    <div class="stage-rainbow">
      <canvas class="rainbow-canvas"></canvas>
    </div>
  `;

  const container = stage.querySelector('.stage-rainbow');
  const canvas = stage.querySelector('.rainbow-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let activePointerId = null;
  let points = [];
  let driving = false;
  let carProgress = 0;
  let carIndex = 0;
  let lastDrawNote = 0;
  const puffs = [];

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

  const onDown = (e) => {
    AudioEngine.unlock();
    if (activePointerId !== null) return;
    const rect = canvas.getBoundingClientRect();
    activePointerId = e.pointerId;
    driving = false;
    carProgress = 0;
    points = [{ x: e.clientX - rect.left, y: e.clientY - rect.top }];
    AudioEngine.playBell(523.25);
  };

  const onMove = (e) => {
    if (e.pointerId !== activePointerId) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const last = points[points.length - 1];
    if (!last || Math.hypot(x - last.x, y - last.y) > 10) {
      points.push({ x, y });
      const now = performance.now();
      if (now - lastDrawNote > 90) {
        lastDrawNote = now;
        const notes = GAME_CONFIG.bubbles.scaleNotes;
        AudioEngine.playBell(notes[points.length % notes.length]);
      }
    }
  };

  const onUp = (e) => {
    if (e.pointerId !== activePointerId) return;
    activePointerId = null;
    if (points.length < 3) {
      // タップだけでも短い虹の坂を作って走る
      const p0 = points[0] || { x: width * 0.25, y: height * 0.55 };
      points = [];
      for (let i = 0; i <= 18; i += 1) {
        const t = i / 18;
        points.push({
          x: Math.max(40, Math.min(width - 40, p0.x - 100 + t * 200)),
          y: p0.y - Math.sin(t * Math.PI) * 55,
        });
      }
    }
    driving = true;
    carProgress = 0;
    carIndex = (carIndex + 1) % GAME_CONFIG.rainbowCar.cars.length;
    AudioEngine.playCarHorn();
  };

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  function drawRainbowPath() {
    if (points.length < 2) return;
    const colors = GAME_CONFIG.rainbowCar.rainbowColors;
    const stripeWidth = 8;
    const totalOffset = ((colors.length - 1) * stripeWidth) / 2;

    colors.forEach((col, cIdx) => {
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = stripeWidth + 1;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      const offsetY = cIdx * stripeWidth - totalOffset;
      ctx.moveTo(points[0].x, points[0].y + offsetY);
      for (let i = 1; i < points.length; i += 1) {
        ctx.lineTo(points[i].x, points[i].y + offsetY);
      }
      ctx.stroke();
      ctx.restore();
    });
  }

  function drawCuteCar(x, y, angle, car) {
    ctx.save();
    ctx.translate(x, y - 22);
    ctx.rotate(angle);

    // 車体
    ctx.fillStyle = car.color;
    ctx.beginPath();
    ctx.roundRect(-34, -14, 68, 28, 12);
    ctx.fill();

    // キャビン
    ctx.fillStyle = car.roofColor;
    ctx.beginPath();
    ctx.roundRect(-20, -28, 40, 18, 8);
    ctx.fill();

    // タイヤ
    ctx.fillStyle = '#3D3A4B';
    ctx.beginPath();
    ctx.arc(-18, 15, 9, 0, Math.PI * 2);
    ctx.arc(18, 15, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-18, 15, 3.5, 0, Math.PI * 2);
    ctx.arc(18, 15, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  let rafId = 0;
  function loop() {
    ctx.clearRect(0, 0, width, height);

    // やわらかい雲の背景装飾
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.arc(width * 0.2, height * 0.2, 34, 0, Math.PI * 2);
    ctx.arc(width * 0.24, height * 0.18, 40, 0, Math.PI * 2);
    ctx.arc(width * 0.29, height * 0.21, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(width * 0.72, height * 0.16, 30, 0, Math.PI * 2);
    ctx.arc(width * 0.77, height * 0.14, 38, 0, Math.PI * 2);
    ctx.arc(width * 0.82, height * 0.17, 28, 0, Math.PI * 2);
    ctx.fill();

    drawRainbowPath();

    for (let i = puffs.length - 1; i >= 0; i -= 1) {
      const pf = puffs[i];
      pf.y -= 0.7;
      pf.r += 0.35;
      pf.alpha -= 0.025;
      if (pf.alpha <= 0) {
        puffs.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = pf.alpha;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(pf.x, pf.y, pf.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (driving && points.length >= 2) {
      const speed = Math.max(0.18, points.length / 85);
      carProgress += speed;
      const idx = Math.floor(carProgress);
      if (idx >= points.length - 1) {
        const endPt = points[points.length - 1];
        drawCuteCar(endPt.x, endPt.y, 0, GAME_CONFIG.rainbowCar.cars[carIndex]);
      } else {
        const frac = carProgress - idx;
        const p1 = points[idx];
        const p2 = points[idx + 1];
        const cx = p1.x + (p2.x - p1.x) * frac;
        const cy = p1.y + (p2.y - p1.y) * frac;
        let angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
        if (Math.abs(angle) > Math.PI / 2) {
          angle = angle > 0 ? angle - Math.PI : angle + Math.PI;
        }
        if (Math.random() < 0.35) {
          puffs.push({ x: cx, y: cy - 10, r: 6, alpha: 0.75 });
        }
        drawCuteCar(cx, cy, angle * 0.55, GAME_CONFIG.rainbowCar.cars[carIndex]);
      }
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
// Game 5: 落ち葉と花びらひらひら (1〜2歳)
// --------------------------------------------------------------------------
function mountLeavesPetalsGame(stage) {
  stage.innerHTML = `
    <div class="stage-leaves">
      <canvas class="leaves-canvas"></canvas>
    </div>
  `;

  const container = stage.querySelector('.stage-leaves');
  const canvas = stage.querySelector('.leaves-canvas');
  const ctx = canvas.getContext('2d');

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let lastChimeTime = 0;
  const pointers = new Map();
  const trails = [];
  const items = [];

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

  const types = GAME_CONFIG.leavesPetals.types;
  for (let i = 0; i < 28; i += 1) {
    const t = types[i % types.length];
    items.push({
      ...t,
      x: Math.random() * (width || 400),
      y: Math.random() * (height || 640),
      vx: (Math.random() - 0.5) * 0.6,
      vy: 0.4 + Math.random() * 0.8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.04,
      swayPhase: Math.random() * Math.PI * 2,
    });
  }

  function applyWind(x, y, dx, dy) {
    trails.push({ x, y, r: 16, alpha: 0.55 });
    let blew = false;
    for (const item of items) {
      const dist = Math.hypot(item.x - x, item.y - y);
      if (dist < 135) {
        const force = (135 - dist) / 135;
        item.vx += (dx * 0.16 + (item.x - x) * 0.03) * force;
        item.vy += (dy * 0.16 - 2.6) * force;
        item.vRot += (Math.random() - 0.5) * 0.25 * force;
        blew = true;
      }
    }
    const now = performance.now();
    if (blew && now - lastChimeTime > 140) {
      lastChimeTime = now;
      const notes = GAME_CONFIG.leavesPetals.chimeNotes;
      AudioEngine.playWindBell(notes[Math.floor(Math.random() * notes.length)]);
    }
  }

  const onDown = (e) => {
    AudioEngine.unlock();
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointers.set(e.pointerId, { x, y });
    applyWind(x, y, 0, -10);
  };

  const onMove = (e) => {
    if (!pointers.has(e.pointerId)) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const prev = pointers.get(e.pointerId);
    applyWind(x, y, x - prev.x, y - prev.y);
    pointers.set(e.pointerId, { x, y });
  };

  const onUp = (e) => pointers.delete(e.pointerId);

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  function drawParticle(item) {
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.rotate(item.rot);
    ctx.fillStyle = item.color;

    if (item.kind === 'petal') {
      ctx.beginPath();
      ctx.moveTo(0, -item.size);
      ctx.quadraticCurveTo(item.size, -item.size * 0.2, 0, item.size * 0.9);
      ctx.quadraticCurveTo(-item.size, -item.size * 0.2, 0, -item.size);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.ellipse(0, 0, item.size * 0.65, item.size, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = item.accent;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -item.size * 0.75);
      ctx.lineTo(0, item.size * 0.85);
      ctx.stroke();
    }
    ctx.restore();
  }

  let rafId = 0;
  function loop() {
    ctx.clearRect(0, 0, width, height);

    for (let i = trails.length - 1; i >= 0; i -= 1) {
      const tr = trails[i];
      tr.r += 1.6;
      tr.alpha -= 0.025;
      if (tr.alpha <= 0) {
        trails.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = tr.alpha;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, tr.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (const item of items) {
      item.swayPhase += 0.03;
      item.vx *= 0.97;
      item.vy = item.vy * 0.96 + 0.045;
      if (item.vy > 1.5) item.vy = 1.5;

      item.x += item.vx + Math.sin(item.swayPhase) * 0.55;
      item.y += item.vy;
      item.rot += item.vRot;
      item.vRot *= 0.96;

      if (item.y > height + 30) {
        item.y = -25;
        item.x = Math.random() * width;
      }
      if (item.y < -40) item.y = height + 20;
      if (item.x < -30) item.x = width + 25;
      if (item.x > width + 30) item.x = -25;

      drawParticle(item);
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
// Game 6: どうぶつ・のりもの図鑑タッチ (1〜2歳)
// --------------------------------------------------------------------------
function mountEncyclopediaGame(stage) {
  const items = GAME_CONFIG.encyclopedia.items;
  stage.innerHTML = `
    <div class="stage-encyclopedia">
      <div class="encyclopedia-grid">
        ${items
          .map(
            (item) => `
          <button type="button" class="encyclopedia-card" data-item-id="${item.id}">
            <div class="encyclopedia-svg">${item.svg}</div>
            <div class="encyclopedia-name">${item.name}</div>
            <div class="encyclopedia-sound-text"></div>
          </button>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  const cardTimers = new Map();
  const cards = stage.querySelectorAll('.encyclopedia-card');

  const onCardTap = (e) => {
    AudioEngine.unlock();
    const card = e.currentTarget;
    const itemId = card.dataset.itemId;
    const item = items.find((x) => x.id === itemId);
    if (!item) return;

    card.classList.add('is-speaking');
    const soundEl = card.querySelector('.encyclopedia-sound-text');
    soundEl.textContent = item.soundText;

    clearTimeout(cardTimers.get(itemId));
    cardTimers.set(
      itemId,
      setTimeout(() => {
        card.classList.remove('is-speaking');
        soundEl.textContent = '';
      }, 1500)
    );

    AudioEngine.playEncyclopediaFx(item.fxType);
    AudioEngine.speak(item.speech, { pitch: 1.2, rate: 0.96 });
  };

  cards.forEach((c) => c.addEventListener('pointerdown', onCardTap));

  return () => {
    cards.forEach((c) => c.removeEventListener('pointerdown', onCardTap));
    cardTimers.forEach((t) => clearTimeout(t));
    AudioEngine.stopSpeech();
  };
}

// --------------------------------------------------------------------------
// Game 7: どっちがおもい？シーソー遊び (2〜3歳)
// --------------------------------------------------------------------------
function mountSeesawGame(stage) {
  const pairs = GAME_CONFIG.seesaw.pairs;
  let pairIndex = 0;
  let leftPlaced = false;
  let rightPlaced = false;
  let swapSides = false;

  stage.innerHTML = `
    <div class="stage-seesaw">
      <div class="seesaw-banner">どっちが おもいかな？</div>
      <div class="seesaw-arena">
        <div class="seesaw-plank-wrap" id="seesaw-plank-wrap">
          <div class="seesaw-plank"></div>
          <div class="seesaw-seat seesaw-seat--left" id="seat-left"></div>
          <div class="seesaw-seat seesaw-seat--right" id="seat-right"></div>
        </div>
        <svg class="seesaw-fulcrum" viewBox="0 0 80 70" xmlns="http://www.w3.org/2000/svg">
          <polygon points="40,6 76,66 4,66" fill="#94A3B8" stroke="#64748B" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="40" cy="18" r="6" fill="#FFFFFF"/>
        </svg>
      </div>
      <div class="seesaw-tray">
        <button type="button" class="big-action-btn" id="seesaw-next-btn" hidden>つぎの ペア！</button>
      </div>
    </div>
  `;

  const banner = stage.querySelector('.seesaw-banner');
  const plankWrap = stage.querySelector('#seesaw-plank-wrap');
  const seatLeft = stage.querySelector('#seat-left');
  const seatRight = stage.querySelector('#seat-right');
  const nextBtn = stage.querySelector('#seesaw-next-btn');

  function getCurrentSides() {
    const pair = pairs[pairIndex];
    return swapSides
      ? { left: pair.light, right: pair.heavy }
      : { left: pair.heavy, right: pair.light };
  }

  function renderPair() {
    leftPlaced = false;
    rightPlaced = false;
    nextBtn.hidden = true;
    banner.textContent = 'タップして のせてみよう！';
    plankWrap.style.transform = 'translateX(-50%) rotate(0deg)';

    const { left, right } = getCurrentSides();
    seatLeft.innerHTML = `
      <button type="button" class="seesaw-item-btn" data-side="left">
        ${left.svg}
        <span class="seesaw-item-label">${left.label}</span>
      </button>
    `;
    seatRight.innerHTML = `
      <button type="button" class="seesaw-item-btn" data-side="right">
        ${right.svg}
        <span class="seesaw-item-label">${right.label}</span>
      </button>
    `;

    // 初期状態は少し浮いてタップを誘う
    seatLeft.style.transform = 'translateY(-16px) scale(0.95)';
    seatRight.style.transform = 'translateY(-16px) scale(0.95)';

    seatLeft.querySelector('button').addEventListener('pointerdown', () => handlePlace('left'));
    seatRight.querySelector('button').addEventListener('pointerdown', () => handlePlace('right'));
  }

  function handlePlace(side) {
    AudioEngine.unlock();
    const { left, right } = getCurrentSides();
    if (side === 'left' && !leftPlaced) {
      leftPlaced = true;
      seatLeft.style.transform = 'translateY(0) scale(1)';
      AudioEngine.playBell(440);
      AudioEngine.speak(left.label, { pitch: 1.15 });
    } else if (side === 'right' && !rightPlaced) {
      rightPlaced = true;
      seatRight.style.transform = 'translateY(0) scale(1)';
      AudioEngine.playBell(523.25);
      AudioEngine.speak(right.label, { pitch: 1.15 });
    } else {
      return;
    }

    if (leftPlaced && !rightPlaced) {
      plankWrap.style.transform = 'translateX(-50%) rotate(-7deg)';
    } else if (!leftPlaced && rightPlaced) {
      plankWrap.style.transform = 'translateX(-50%) rotate(7deg)';
    } else if (leftPlaced && rightPlaced) {
      const leftHeavier = left.weight > right.weight;
      const heavyItem = leftHeavier ? left : right;
      const angle = leftHeavier ? -17 : 17;

      setTimeout(() => {
        plankWrap.style.transform = `translateX(-50%) rotate(${angle}deg)`;
        AudioEngine.playHeavyThud();
        setTimeout(() => AudioEngine.playLightFloat(), 240);
        banner.textContent = `${heavyItem.label} が おもいね！`;
        AudioEngine.speak(`ズシン！${heavyItem.label}のほうが おもいね！`, { pitch: 1.1 });
        nextBtn.hidden = false;
      }, 220);
    }
  }

  const onNext = () => {
    AudioEngine.unlock();
    pairIndex = (pairIndex + 1) % pairs.length;
    swapSides = Math.random() > 0.45;
    AudioEngine.playBell(659.25);
    renderPair();
  };

  nextBtn.addEventListener('pointerdown', onNext);
  renderPair();

  return () => {
    nextBtn.removeEventListener('pointerdown', onNext);
    AudioEngine.stopSpeech();
  };
}

// --------------------------------------------------------------------------
// Game 8: どっちがはやい？かけっこ競争 (2〜3歳)
// --------------------------------------------------------------------------
function mountRaceGame(stage) {
  const pairs = GAME_CONFIG.race.pairs;
  let pairIndex = 0;
  let topIsFast = true;
  let racing = false;
  let finished = false;
  let rafId = 0;

  stage.innerHTML = `
    <div class="stage-race">
      <div class="race-status" id="race-status">どっちが はやいかな？</div>
      <div class="race-track" id="race-track">
        <div class="race-finish-line"></div>
        <div class="race-lane"><div class="race-racer" id="racer-top"></div></div>
        <div class="race-lane"><div class="race-racer" id="racer-bottom"></div></div>
      </div>
      <div>
        <button type="button" class="big-action-btn" id="race-action-btn">スタート！</button>
      </div>
    </div>
  `;

  const statusEl = stage.querySelector('#race-status');
  const trackEl = stage.querySelector('#race-track');
  const racerTop = stage.querySelector('#racer-top');
  const racerBottom = stage.querySelector('#racer-bottom');
  const actionBtn = stage.querySelector('#race-action-btn');

  function setupPair() {
    racing = false;
    finished = false;
    cancelAnimationFrame(rafId);
    const pair = pairs[pairIndex];
    const topData = topIsFast ? pair.fast : pair.slow;
    const bottomData = topIsFast ? pair.slow : pair.fast;

    racerTop.innerHTML = `${topData.svg}<span class="race-racer-name">${topData.label}</span>`;
    racerBottom.innerHTML = `${bottomData.svg}<span class="race-racer-name">${bottomData.label}</span>`;
    racerTop.style.transform = 'translateX(0px)';
    racerBottom.style.transform = 'translateX(0px)';
    statusEl.textContent = 'どっちが はやいかな？';
    actionBtn.textContent = 'よーい、ドン！';
    actionBtn.hidden = false;
  }

  function startRace() {
    if (racing || finished) return;
    AudioEngine.unlock();
    racing = true;
    actionBtn.hidden = true;
    statusEl.textContent = 'がんばれ！がんばれ！';
    AudioEngine.playStartWhistle();
    AudioEngine.speak('よーい、ドン！', { pitch: 1.25 });

    const pair = pairs[pairIndex];
    const topData = topIsFast ? pair.fast : pair.slow;
    const bottomData = topIsFast ? pair.slow : pair.fast;

    const maxDist = Math.max(160, trackEl.clientWidth - racerTop.clientWidth - 52);
    const startTime = performance.now();
    let winnerAnnounced = false;

    function tick(now) {
      const elapsed = now - startTime;
      const pTop = Math.min(1, elapsed / topData.durationMs);
      const pBottom = Math.min(1, elapsed / bottomData.durationMs);

      const bounceTop = pTop < 1 ? Math.sin(elapsed * 0.025) * 4 : 0;
      const bounceBottom = pBottom < 1 ? Math.sin(elapsed * 0.015) * 3 : 0;

      racerTop.style.transform = `translate(${pTop * maxDist}px, ${bounceTop}px)`;
      racerBottom.style.transform = `translate(${pBottom * maxDist}px, ${bounceBottom}px)`;

      if (!winnerAnnounced && (pTop >= 1 || pBottom >= 1)) {
        winnerAnnounced = true;
        AudioEngine.playGoalFanfare();
        statusEl.textContent = `${pair.fast.label} が はやい！`;
        AudioEngine.speak(`${pair.fast.label}が はやいね！`, { pitch: 1.2 });
      }

      if (pTop >= 1 && pBottom >= 1) {
        racing = false;
        finished = true;
        actionBtn.textContent = 'つぎの きょうそう！';
        actionBtn.hidden = false;
        return;
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);
  }

  const onAction = () => {
    if (finished) {
      AudioEngine.unlock();
      pairIndex = (pairIndex + 1) % pairs.length;
      topIsFast = Math.random() > 0.5;
      setupPair();
      AudioEngine.playBell(587.33);
    } else {
      startRace();
    }
  };

  actionBtn.addEventListener('pointerdown', onAction);
  trackEl.addEventListener('pointerdown', startRace);
  setupPair();

  return () => {
    cancelAnimationFrame(rafId);
    actionBtn.removeEventListener('pointerdown', onAction);
    trackEl.removeEventListener('pointerdown', startRace);
    AudioEngine.stopSpeech();
  };
}

// --------------------------------------------------------------------------
// Game 9: シルエット型はめパズル (2〜3歳)
// --------------------------------------------------------------------------
function mountPuzzleGame(stage) {
  const stages = GAME_CONFIG.puzzle.stages;
  let stageIndex = 0;
  let solvedCount = 0;
  const confetti = [];
  let confettiRaf = 0;

  stage.innerHTML = `
    <div class="stage-puzzle">
      <div class="puzzle-title" id="puzzle-title">おなじ かたち に はめてね！</div>
      <div class="puzzle-slots-row" id="puzzle-slots"></div>
      <div class="puzzle-pieces-row" id="puzzle-pieces"></div>
      <button type="button" class="big-action-btn" id="puzzle-next-btn" hidden>つぎの パズル！</button>
      <canvas class="confetti-canvas" id="confetti-canvas"></canvas>
    </div>
  `;

  const titleEl = stage.querySelector('#puzzle-title');
  const slotsRow = stage.querySelector('#puzzle-slots');
  const piecesRow = stage.querySelector('#puzzle-pieces');
  const nextBtn = stage.querySelector('#puzzle-next-btn');
  const confettiCanvas = stage.querySelector('#confetti-canvas');
  const cctx = confettiCanvas.getContext('2d');

  function resizeConfetti() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }
  resizeConfetti();
  window.addEventListener('resize', resizeConfetti);

  function spawnConfetti(cx, cy, count = 26) {
    const colors = ['#FF6B6B', '#FFD166', '#6BCB9B', '#4DABF7', '#B197FC', '#FF9AA2'];
    for (let i = 0; i < count; i += 1) {
      const a = Math.random() * Math.PI * 2;
      const sp = 3 + Math.random() * 6;
      confetti.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 4,
        w: 8 + Math.random() * 6,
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
      p.alpha -= 0.014;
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

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  let activeDrag = null;

  function loadStage() {
    solvedCount = 0;
    nextBtn.hidden = true;
    titleEl.textContent = 'おなじ かたち に はめてね！';
    const current = stages[stageIndex];

    slotsRow.innerHTML = current.items
      .map(
        (item) => `
      <div class="puzzle-slot" data-slot-id="${item.id}">
        <div class="puzzle-silhouette">${item.silhouetteSvg}</div>
      </div>
    `
      )
      .join('');

    const shuffled = shuffle(current.items);
    piecesRow.innerHTML = shuffled
      .map(
        (item) => `
      <div class="puzzle-piece-home">
        <div class="puzzle-piece" data-piece-id="${item.id}">
          ${item.colorSvg}
        </div>
      </div>
    `
      )
      .join('');

    piecesRow.querySelectorAll('.puzzle-piece').forEach((pieceEl) => {
      pieceEl.addEventListener('pointerdown', (e) => {
        if (pieceEl.dataset.locked === '1' || activeDrag) return;
        AudioEngine.unlock();
        e.preventDefault();
        pieceEl.setPointerCapture(e.pointerId);

        const rect = pieceEl.getBoundingClientRect();
        activeDrag = {
          pointerId: e.pointerId,
          el: pieceEl,
          pieceId: pieceEl.dataset.pieceId,
          offsetX: e.clientX - rect.left,
          offsetY: e.clientY - rect.top,
          width: rect.width,
          height: rect.height,
        };

        pieceEl.classList.remove('is-returning');
        pieceEl.classList.add('is-dragging');
        pieceEl.style.width = `${rect.width}px`;
        pieceEl.style.height = `${rect.height}px`;
        pieceEl.style.left = `${rect.left}px`;
        pieceEl.style.top = `${rect.top}px`;
        AudioEngine.playBell(523.25);
      });
    });
  }

  const onDocMove = (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;
    const x = e.clientX - activeDrag.offsetX;
    const y = e.clientY - activeDrag.offsetY;
    activeDrag.el.style.left = `${x}px`;
    activeDrag.el.style.top = `${y}px`;

    const pieceCx = x + activeDrag.width / 2;
    const pieceCy = y + activeDrag.height / 2;

    slotsRow.querySelectorAll('.puzzle-slot').forEach((slotEl) => {
      const sr = slotEl.getBoundingClientRect();
      const scx = sr.left + sr.width / 2;
      const scy = sr.top + sr.height / 2;
      const near = Math.hypot(pieceCx - scx, pieceCy - scy) < Math.max(72, sr.width * 0.65);
      slotEl.classList.toggle('is-hover', near && slotEl.dataset.slotId === activeDrag.pieceId);
    });
  };

  const onDocUp = (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;
    const drag = activeDrag;
    activeDrag = null;

    const pr = drag.el.getBoundingClientRect();
    const pieceCx = pr.left + pr.width / 2;
    const pieceCy = pr.top + pr.height / 2;

    const matchingSlot = slotsRow.querySelector(`.puzzle-slot[data-slot-id="${drag.pieceId}"]`);
    matchingSlot.classList.remove('is-hover');
    const sr = matchingSlot.getBoundingClientRect();
    const scx = sr.left + sr.width / 2;
    const scy = sr.top + sr.height / 2;
    const snapDist = Math.max(78, sr.width * 0.68);

    if (Math.hypot(pieceCx - scx, pieceCy - scy) < snapDist) {
      // ピンポーン！吸い込まれるようにハマる
      drag.el.dataset.locked = '1';
      drag.el.classList.remove('is-dragging');
      drag.el.style.position = '';
      drag.el.style.left = '';
      drag.el.style.top = '';
      drag.el.style.width = '';
      drag.el.style.height = '';

      const item = stages[stageIndex].items.find((x) => x.id === drag.pieceId);
      matchingSlot.classList.add('is-filled');
      matchingSlot.innerHTML = `<div class="puzzle-silhouette">${item.colorSvg}</div>`;
      drag.el.parentElement.style.visibility = 'hidden';

      solvedCount += 1;
      spawnConfetti(scx, scy, 28);
      AudioEngine.playPinPon();

      if (solvedCount >= 3) {
        titleEl.textContent = 'やったね！ぜんぶ せいかい！';
        AudioEngine.speak('ピンポーン！せいかい！すごいね！', { pitch: 1.2 });
        setTimeout(() => {
          spawnConfetti(window.innerWidth * 0.3, window.innerHeight * 0.35, 30);
          spawnConfetti(window.innerWidth * 0.7, window.innerHeight * 0.35, 30);
          AudioEngine.playGoalFanfare();
        }, 350);
        nextBtn.hidden = false;
      } else {
        AudioEngine.speak(`ピンポーン！${item.label}、せいかい！`, { pitch: 1.2 });
      }
    } else {
      // 間違えてもブザーは鳴らさず元の位置へ戻る
      drag.el.classList.remove('is-dragging');
      drag.el.classList.add('is-returning');
      drag.el.style.position = '';
      drag.el.style.left = '';
      drag.el.style.top = '';
      drag.el.style.width = '';
      drag.el.style.height = '';
    }
  };

  window.addEventListener('pointermove', onDocMove);
  window.addEventListener('pointerup', onDocUp);
  window.addEventListener('pointercancel', onDocUp);

  const onNext = () => {
    AudioEngine.unlock();
    stageIndex = (stageIndex + 1) % stages.length;
    AudioEngine.playBell(659.25);
    loadStage();
  };
  nextBtn.addEventListener('pointerdown', onNext);

  loadStage();

  return () => {
    cancelAnimationFrame(confettiRaf);
    window.removeEventListener('resize', resizeConfetti);
    window.removeEventListener('pointermove', onDocMove);
    window.removeEventListener('pointerup', onDocUp);
    window.removeEventListener('pointercancel', onDocUp);
    nextBtn.removeEventListener('pointerdown', onNext);
    AudioEngine.stopSpeech();
  };
}

const GAME_RUNNERS = {
  bubbles: mountBubblesGame,
  peekaboo: mountPeekabooGame,
  kaleidoscope: mountKaleidoscopeGame,
  rainbow_car: mountRainbowCarGame,
  leaves_petals: mountLeavesPetalsGame,
  encyclopedia: mountEncyclopediaGame,
  seesaw: mountSeesawGame,
  race: mountRaceGame,
  puzzle: mountPuzzleGame,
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
const pwaInstallBtn = document.getElementById('pwa-install-btn');
const iosInstallModal = document.getElementById('ios-install-modal');
const iosModalClose = document.getElementById('ios-modal-close');
const offlineBanner = document.getElementById('offline-banner');

let activeGameCleanup = null;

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
  homeGridContainer.innerHTML = AGE_GROUPS.map((group) => {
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

  homeGridContainer.querySelectorAll('.game-card').forEach((card) => {
    card.addEventListener('click', () => {
      AudioEngine.unlock();
      openGame(card.dataset.gameId);
    });
  });
}

function openGame(gameId) {
  const runner = GAME_RUNNERS[gameId];
  if (!runner) return;

  // プレイ記録をlocalStorageに保存
  appState.playCounts[gameId] = (appState.playCounts[gameId] || 0) + 1;
  StorageManager.save(appState);

  if (activeGameCleanup) {
    activeGameCleanup();
    activeGameCleanup = null;
  }

  homeView.hidden = true;
  gameView.hidden = false;
  AudioEngine.playBell(587.33);
  activeGameCleanup = runner(gameStage);
}

function goHome() {
  if (activeGameCleanup) {
    activeGameCleanup();
    activeGameCleanup = null;
  }
  AudioEngine.stopSpeech();
  gameStage.innerHTML = '';
  gameView.hidden = true;
  homeView.hidden = false;
  renderHomeGrid();
}

// --------------------------------------------------------------------------
// 乳幼児向け誤タップ防止「3秒間長押し」ホームボタン（マルチタッチ分離対応）
// --------------------------------------------------------------------------
(() => {
  const HOLD_DURATION_MS = 3000;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 31; // ~194.78
  let holdingPointerId = null;
  let holdStart = 0;
  let holdRaf = 0;

  function resetHold() {
    holdingPointerId = null;
    cancelAnimationFrame(holdRaf);
    backHoldBtn.classList.remove('is-holding');
    backRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
  }

  function tickHold(now) {
    if (holdingPointerId === null) return;
    const elapsed = now - holdStart;
    const progress = Math.min(1, elapsed / HOLD_DURATION_MS);
    backRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - progress));

    if (progress >= 1) {
      resetHold();
      AudioEngine.playBell(783.99);
      goHome();
      return;
    }
    holdRaf = requestAnimationFrame(tickHold);
  }

  backHoldBtn.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    AudioEngine.unlock();
    if (holdingPointerId !== null) return;
    holdingPointerId = e.pointerId;
    backHoldBtn.setPointerCapture(e.pointerId);
    holdStart = performance.now();
    backHoldBtn.classList.add('is-holding');
    holdRaf = requestAnimationFrame(tickHold);
  });

  const cancelIfSame = (e) => {
    if (e.pointerId === holdingPointerId) {
      resetHold();
    }
  };
  backHoldBtn.addEventListener('pointerup', cancelIfSame);
  backHoldBtn.addEventListener('pointercancel', cancelIfSame);
})();

// --------------------------------------------------------------------------
// PWA インストール導線（インストール済み時は自動非表示） & オフライン・SW更新
// --------------------------------------------------------------------------
const installModalBody = document.getElementById('install-modal-body');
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
  const shouldHide = appInstalled || isRunningStandalone();
  pwaInstallBtn.hidden = shouldHide;
}

// 起動時に表示モード・インストール済み状態を確認
updateInstallButtonVisibility();

['standalone', 'minimal-ui', 'fullscreen'].forEach((mode) => {
  const mql = window.matchMedia(`(display-mode: ${mode})`);
  if (mql.addEventListener) {
    mql.addEventListener('change', updateInstallButtonVisibility);
  }
});

if ('getInstalledRelatedApps' in navigator) {
  navigator.getInstalledRelatedApps()
    .then((apps) => {
      if (Array.isArray(apps) && apps.length > 0) {
        appInstalled = true;
        updateInstallButtonVisibility();
      }
    })
    .catch(() => {});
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

// iOS Safari用 apple-touch-icon PNGをオンメモリCanvasで生成（リポジトリ容量消費ゼロ）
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
    // ignore canvas conversion failure
  }
})();

function updateOnlineUI() {
  offlineBanner.hidden = navigator.onLine;
}
window.addEventListener('online', updateOnlineUI);
window.addEventListener('offline', updateOnlineUI);
updateOnlineUI();

// Service Worker 登録・強制クリーン更新検知
if ('serviceWorker' in navigator) {
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', { scope: './' });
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
      // ignore SW registration failure in restricted environments
    }
  });
}

// 初期描画
renderMuteButton();
renderHomeGrid();
