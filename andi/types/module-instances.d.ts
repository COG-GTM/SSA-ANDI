/**
 * TypeScript type definitions for specific ANDI module instances.
 *
 * Each module is instantiated inside its own `init_module()` function
 * via `new AndiModule(versionNumber, letter)` and then has `analyze`
 * and `results` assigned. Some modules add extra instance properties.
 */

/// <reference path="core.d.ts" />

/**
 * Base interface that every module instance conforms to.
 * Extends the core IAndiModule with the required lifecycle methods.
 */
interface IAndiModuleInstance extends IAndiModule {
    analyze: () => void;
    results: () => void;
}

/**
 * fANDI: Focusable elements module (default mode).
 * Source: andi/fandi.js lines 5-304.
 */
interface FAndiModule extends IAndiModuleInstance {
    accesskeys?: IAndiAccesskeys;
}

interface IAndiAccesskeys {
    getListHtml(): string;
    push(element: HTMLElement, accesskey: string, index: number): void;
}

/**
 * tANDI: Tables module.
 * Source: andi/tandi.js lines 6-1700.
 */
interface TAndiModule extends IAndiModuleInstance {
    scopeLevelLimit: number;
    associatedHeaderCellsDelimeter: string;
    reset(): void;
    hideModeButtons(): void;
    showModeButtons(): void;
    viewList_buildTable(): void;
    viewList_attachEvents(): void;
    viewList_highlightSelectedTable(index: number, scroll?: boolean): void;
    viewList_toggle(button: HTMLElement): void;
    viewList_buttonAppended?: boolean;
    viewList_tableReady?: boolean;
    redoMarkup(): void;
    grab_headers(element: HTMLElement): string;
}

/**
 * lANDI: Links & buttons module.
 * Source: andi/landi.js.
 */
interface LAndiModule extends IAndiModuleInstance {}

/**
 * sANDI: Structures module.
 * Source: andi/sandi.js.
 */
interface SAndiModule extends IAndiModuleInstance {}

/**
 * cANDI: Color contrast module.
 * Source: andi/candi.js.
 */
interface CAndiModule extends IAndiModuleInstance {}

/**
 * hANDI: Hidden content module.
 * Source: andi/handi.js.
 */
interface HAndiModule extends IAndiModuleInstance {}

/**
 * iANDI: Iframes module.
 * Source: andi/iandi.js.
 */
interface IAndiModuleIframes extends IAndiModuleInstance {}

/**
 * gANDI: Graphics/images module.
 * Source: andi/gandi.js.
 */
interface GAndiModule extends IAndiModuleInstance {}

/**
 * Maps each module letter to the version number string declared
 * in the module's source file.
 */
interface ModuleVersionMap {
    f: string;
    t: string;
    l: string;
    s: string;
    c: string;
    h: string;
    i: string;
    g: string;
}
