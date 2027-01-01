// Animation sirf mouse wale devices par, aur jab user ne "reduce motion" on na kiya ho.
export const pointerMotion = () =>
  window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
