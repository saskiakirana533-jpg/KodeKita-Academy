/*
 * Konfigurasi Tailwind CSS (Play CDN).
 *
 * Tailwind dan Bootstrap dipakai bersamaan, jadi dua hal diatur supaya tidak bentrok:
 *  1. prefix "tw-"  -> semua kelas Tailwind ditulis tw-flex, tw-p-4, dst.
 *     Dengan begitu tidak tabrakan dengan kelas Bootstrap yang namanya sama (p-4, gap-3, shadow, dll).
 *  2. preflight dimatikan -> reset CSS dari Bootstrap (Reboot) tidak ditimpa Tailwind.
 *
 * Pembagian tugas:
 *  - Bootstrap : grid, navbar, accordion, modal, tab, tabel, form, toast, badge, progress
 *  - Tailwind  : spacing, flex, tipografi, warna, radius, dan detail tampilan lain
 */
tailwind.config = {
  prefix: 'tw-',
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        navy: '#1E2A5A',
        brand: '#3B6EF5',
        accent: '#FFC83D',
        paper: '#F5F7FF',
        ink: '#1F2430',
        ok: '#22A06B',
        warn: '#F08A24'
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      }
    }
  }
};
