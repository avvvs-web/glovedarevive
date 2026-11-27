/**
 * Runs in <head> before paint. Adds `js-motion` (which hides elements that
 * animate in) only when the visitor allows motion, and removes it after 4s if
 * the Motion component never mounted, so the page can never stay blank.
 */
export const MOTION_BOOT = `(function(){var d=document.documentElement;if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js-motion');setTimeout(function(){if(!d.classList.contains('motion-ready'))d.classList.remove('js-motion')},4000)})();`;
