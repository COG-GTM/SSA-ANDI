/**
 * TypeScript type definitions for ANDI's core module system.
 *
 * Based on the AndiModule constructor in andi/andi.js (lines 146-242)
 * and the static methods defined on AndiModule throughout the file.
 */

/** Valid module letter identifiers used to launch ANDI modules. */
type ModuleLetter = "f" | "g" | "l" | "t" | "s" | "c" | "h" | "i";

/** Record of active action button states keyed by button name. */
interface ActiveActionButtons {
    [buttonName: string]: boolean;
}

/**
 * Defines the contract that every ANDI module instance must satisfy.
 * Each module (fANDI, tANDI, etc.) is created via `new AndiModule(version, letter)`
 * and then assigns its own `analyze` and `results` implementations.
 */
interface IAndiModule {
    /** Runs the module's accessibility analysis on the test page. Undefined until the module implements it. */
    analyze: (() => void) | undefined;
    /** Renders the module's results into the ANDI bar. Undefined until the module implements it. */
    results: (() => void) | undefined;
}

/**
 * Constructor function that creates an ANDI module instance.
 *
 * Instantiating a module sets up the module menu, resets the prev/next
 * element button handlers, and loads the module's CSS file (for non-default modules).
 */
interface AndiModuleConstructor {
    new (moduleVersionNumber: string, moduleLetter: ModuleLetter): IAndiModule;

    /** The currently active module letter. Defaults to "f". */
    module: ModuleLetter;

    /** Record tracking which action buttons are currently pressed. */
    activeActionButtons: ActiveActionButtons;

    /**
     * Handles mouseenter on inspectable elements.
     * Checks for the shift key; if not held and the element is not excluded,
     * calls `AndiModule.inspect`.
     */
    hoverability: (this: HTMLElement, event: JQuery.MouseEnterEvent) => void;

    /**
     * Handles focus on inspectable elements.
     * Erases the laser, inspects the element, and resizes heights.
     */
    focusability: (this: HTMLElement) => void;

    /**
     * Inspects a single element. Implemented per-module inside the module's
     * `init_module` function (e.g. fandi.js line 291, tandi.js line 307).
     */
    inspect: (element: HTMLElement) => void;

    /** Called during soft reset to perform module-specific cleanup. Does nothing by default. */
    cleanup: (testPage?: HTMLElement, element?: HTMLElement) => void;

    /**
     * Initialise `activeActionButtons` with the provided defaults.
     * Only sets values when the current object is empty (i.e. first module load or module switch).
     */
    initActiveActionButtons: (buttonsObject: ActiveActionButtons) => void;

    /**
     * Programmatically clicks action buttons whose names appear in `buttonsArray`
     * and whose value in `activeActionButtons` is `true`.
     */
    engageActiveActionButtons: (buttonsArray: string[]) => void;

    /** Shows the module selection dropdown menu and conditionally hides unavailable modules. */
    showMenu: () => void;

    /** Hides the module selection dropdown menu after a brief timeout. */
    hideMenu: () => void;

    /**
     * Launches the module identified by `module`.
     * Handles CSS injection, script loading, test-page data refresh, and global checks.
     */
    launchModule: (module: ModuleLetter) => void;

    /**
     * Adds the `ANDI508-moduleMenu-unavailable` class to the button for the
     * given module letter, unless that module is currently active.
     */
    disableModuleButton: (letter: ModuleLetter) => void;

    /** Prototype carrying optional per-instance overrides. */
    prototype: IAndiModulePrototype;
}

/** Prototype members that individual module instances may override. */
interface IAndiModulePrototype {
    hoverability: ((event: JQuery.MouseEnterEvent) => void) | undefined;
    focusability: (() => void) | undefined;
    inspect: ((element: HTMLElement) => void) | undefined;
    cleanup: ((testPage?: HTMLElement, element?: HTMLElement) => void) | undefined;
}

/**
 * Represents a single accessibility alert definition.
 * Instances are created at the top level of andi.js (e.g. `var alert_0001 = new Alert(...)`).
 */
interface IAlert {
    /** Severity: "danger", "warning", or "caution". */
    level: "danger" | "warning" | "caution";
    /** Numeric group id that this alert belongs to. */
    group: string;
    /** Default human-readable message text (may contain %%% placeholders). */
    message: string;
    /** Identifier linking to the help-page documentation section. */
    info: string;
    /** Optional alert button configuration. */
    alertButton?: IAlertButton;
}

interface IAlertConstructor {
    new (
        level: "danger" | "warning" | "caution",
        group: string,
        message: string,
        info: string,
        alertButton?: IAlertButton
    ): IAlert;

    /** Representation of an empty string shown on screen. */
    emptyString: string;
    /** Maximum character count (2x screen-reader breath interval). */
    characterLimiter: number;
    /** List of valid WAI-ARIA role values. */
    validAriaRoles: string[];
}

/** Configuration object for an alert-level action button. */
interface IAlertButton {
    label: string;
    id: string;
    clickLogic: () => void;
    overlayIcon: string;
}

interface IAlertButtonConstructor {
    new (label: string, id: string, clickLogic: () => void, overlayIcon: string): IAlertButton;
}

/** A single alert group heading with categorised alert arrays. */
interface IAlertGroup {
    heading: string;
    level: "danger" | "warning" | "caution" | undefined;
    dangers: string[];
    warnings: string[];
    cautions: string[];
}

interface IAlertGroupConstructor {
    new (heading: string): IAlertGroup;
}

/** Coordinates returned by jQuery `.offset()`. */
interface Coordinates {
    top: number;
    left: number;
}

/** A single add-on property entry used in the accessible-components table. */
interface AddOnProperty {
    name: string;
    val: string;
}
