/**
 * TypeScript type definitions for ANDI's browser support detection.
 *
 * Based on the browserSupports object in andi/andi.js (lines 63-67).
 */

/** Feature-detection flags evaluated at ANDI startup. */
interface BrowserSupports {
    /** `true` when the browser supports SVG (i.e. `typeof SVGRect !== "undefined"`). */
    svg: boolean;
    /** `true` when the user-agent string matches MSIE or Trident (Internet Explorer). */
    isIE: boolean;
}

declare var browserSupports: BrowserSupports;
