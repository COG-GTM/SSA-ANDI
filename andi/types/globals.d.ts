/**
 * TypeScript type definitions for ANDI's global singleton objects.
 *
 * Based on the global variable declarations in andi/andi.js (lines 50-61)
 * and the constructor functions defined throughout the file.
 */

/// <reference path="core.d.ts" />
/// <reference path="browser-support.d.ts" />
/// <reference path="module-instances.d.ts" />

/**
 * AndiBar handles updating the ANDI display bar including
 * element inspection, output rendering, and the accessible-components table.
 * Constructor: andi.js lines 861-1203.
 */
interface AndiBar {
    prepareActiveElementInspection(element: HTMLElement): void;
    displayOutput(elementData: IAndiData, element: HTMLElement, addOnProps: AddOnProperty[]): void;
    displayTable(elementData: IAndiData, element: HTMLElement, addOnProps: AddOnProperty[]): void;
    focusIsOnInspectableElement(): boolean;
    showStartUpSummary(summary: string, showPageAnalysis?: boolean): void;
    updateResultsSummary(summary: string): void;
    showElementControls(): void;
    hideElementControls(): void;
    showModuleLoading(): void;
    hideModuleLoading(): void;
    initializeModuleActionGroups(): void;
}

interface AndiBarConstructor {
    new (): AndiBar;
}

/**
 * AndiResetter restores the test page to its original state and
 * manages height calculations for the ANDI bar / test-page split.
 * Constructor: andi.js lines 1206-1323.
 */
interface AndiResetter {
    hardReset(): void;
    softReset(testPage: HTMLElement | JQuery): void;
    resizeHeights(hideSettingsList?: boolean): void;
    storeTestPageFixedPositionDistances(element: HTMLElement): void;
    restoreTestPageFixedPositionDistances(testPage: HTMLElement | JQuery): void;
    resizeHeightsOnWindowResize(): void;
}

interface AndiResetterConstructor {
    new (): AndiResetter;
}

/**
 * AndiSettings persists and applies user-configurable ANDI settings
 * (mini-mode, linearize, element highlights, etc.).
 * Constructor: andi.js lines 1391-1591.
 */
interface AndiSettings {
    saveANDIsettings(): void;
    loadANDIsettings(): void;
    minimode(on: boolean): void;
    linearize(on: boolean): void;
    showSettingsList(): void;
    hideSettingsList(): void;
    setting_on(button: JQuery): void;
    setting_off(button: JQuery): void;
}

interface AndiSettingsConstructor {
    new (): AndiSettings;
    /** Global animation speed in milliseconds. */
    andiAnimationSpeed: number;
    /** Whether element highlights are enabled. */
    elementHighlightsOn: boolean;
}

/**
 * AndiHotkeyList manages keyboard shortcut assignments and the
 * hotkey display panel.
 * Constructor: andi.js lines 1326-1388.
 */
interface AndiHotkeyList {
    showHotkeysList(): void;
    hideHotkeysList(): void;
    buildHotkeyList(): void;
}

interface AndiHotkeyListConstructor {
    new (): AndiHotkeyList;
}

/**
 * AndiCheck performs accessibility checks and throws alerts.
 * Constructor: andi.js lines 3101-3682.
 */
interface AndiCheck {
    commonFocusableElementChecks(andiData: IAndiData, element: JQuery): void;
    lookForCanvasFallback(element: HTMLElement): void;
    isThisElementDisabled(element: HTMLElement): boolean;
    areThereDisabledElements(type: string): void;
    areLabelForValid(): void;
    wereComponentsFound(isTabbable: boolean, tableBody: JQuery): void;
    areThereAnyDuplicateIds(component: string, id: string): void;
    areThereAnyDuplicateFors(element: HTMLElement, data: IAndiData): void;
    areThereAnyTroublesomeJavascriptEvents(element: HTMLElement): void;
    clickableAreaCheck(element: HTMLElement, andiData: IAndiData): void;
    areThereAriaIssues(element: HTMLElement, data: IAndiData): void;
    hasThisElementBeenHiddenFromScreenReader(element: HTMLElement, elementData: IAndiData, isDangerous: boolean): void;
    areThereComponentsThatShouldntBeCombined(data: IAndiData): void;
    checkCharacterLimit(componentText: string, componentName: string): string;
    areThereMissingReferences(attribute: string, missingReferences: string[]): void;
    detectDeprecatedHTML(element: HTMLElement): void;
    isThereExactlyOnePageTitle(): void;
    areThereMoreExclusiveChildrenThanParents(): void;
}

interface AndiCheckConstructor {
    new (): AndiCheck;
    emptyString: string;
    characterLimiter: number;
    validAriaRoles: string[];
}

/**
 * AndiAlerter manages the creation, storage, and display of
 * accessibility alerts in the ANDI bar.
 * Constructor: andi.js lines 3684-4030.
 */
interface AndiAlerter {
    dangers: string[];
    warnings: string[];
    cautions: string[];
    throwAlert(alertObject: IAlert, customMessage?: string | string[], index?: number): void;
    throwAlertOnOtherElement(index: number, alertObject: IAlert, customMessage?: string | string[]): void;
    addToAlertsList(alertObject: IAlert, message: string, index: number): void;
    updateAlertList(): void;
    createAlertGroups(): IAlertGroup[];
    reset(): void;
}

interface AndiAlerterConstructor {
    new (): AndiAlerter;
    /** Master array of all alert groups for the current analysis pass. */
    alertGroups: IAlertGroup[];
}

/**
 * AndiLaser draws SVG lines connecting related elements on screen
 * for visual association.
 * Constructor: andi.js lines 1644-1722.
 */
interface AndiLaser {
    drawLaser(fromHereCoords: Coordinates, toHereCoords: Coordinates, targetObject: JQuery): void;
    eraseLaser(): boolean;
    drawAlertLaser(event: JQuery.MouseOverEvent): void;
    createLaserTrigger(triggerObject: JQuery | HTMLElement, targetObject: JQuery | HTMLElement): void;
    createLaserTarget(targetElement: HTMLElement, referencedText: string): string;
    cleanupLaserTargets(testPage: HTMLElement | JQuery): void;
    createReferencedComponentLaserTriggers(): void;
}

interface AndiLaserConstructor {
    new (): AndiLaser;
}

/**
 * AndiFocuser manages programmatic focus placement on test-page elements.
 * Constructor: andi.js lines 1594-1637.
 */
interface AndiFocuser {
    focusByIndex(index: number | string): void;
    addFocusClick(element: JQuery): void;
    focusOn(element: JQuery): void;
}

interface AndiFocuserConstructor {
    new (): AndiFocuser;
}

/**
 * AndiUtility provides string manipulation helpers, pseudo-content
 * detection, and block-element checks.
 * Constructor: andi.js lines 1725-1920.
 */
interface AndiUtility {
    greaterthan_regex: RegExp;
    lessthanthan_regex: RegExp;
    ampersand_regex: RegExp;
    whitespace_regex: RegExp;
    formatForHtml(string: string | undefined): string | undefined;
    condenseWhitespace(string: string | undefined): string | undefined;
    stripHTML(string: string): string;
    getVisibleInnerText(element: HTMLElement, root: HTMLElement): string;
    getPseudoContent(pseudo: string, element: HTMLElement): [string, string] | undefined;
    isBlockElement(node: HTMLElement): boolean;
    normalizeOutput(text: string): string;
}

interface AndiUtilityConstructor {
    new (): AndiUtility;
}

/**
 * AndiOverlay creates, inserts, and removes overlay elements on
 * the test page for visual indicators.
 * Constructor: andi.js lines 1927-2079.
 */
interface AndiOverlay {
    createOverlay(purposeClass: string, innerText: string | number, title?: string, tabindex?: number): HTMLSpanElement;
    removeOverlay(purposeClass: string): void;
    removeAllOverlays(): void;
    overlay_duplicateIds(): void;
    overlay_disabledElements(alsoAriaDisabled?: boolean): void;
    insertAssociatedOverlay(element: HTMLElement | Text, overlayObject: HTMLSpanElement, alwaysBefore?: boolean): void;
    overlayTitleAttributes(): void;
    overlayButton_on(icon: string, button: JQuery): void;
    overlayButton_off(icon: string, button: JQuery): void;
}

interface AndiOverlayConstructor {
    new (): AndiOverlay;
    prototype: AndiOverlayPrototype;
}

/** Prototype methods added by individual modules (e.g. fandi.js, tandi.js). */
interface AndiOverlayPrototype {
    overlayTabOrder?: () => void;
    overlayLabelTags?: () => void;
    overlayTableMarkup?: () => void;
}

/**
 * Accessible component grouping information attached to an element.
 */
interface AndiGrouping {
    role: string;
    text: string;
}

/**
 * IAndiData represents the data object attached to each inspected element
 * via `$(element).data("andi508")`.
 * Created by `new AndiData(element)` in andi.js lines 2088-2114.
 */
interface IAndiData {
    andiElementIndex: number;
    components: AndiComponents;
    tagNameText?: string;
    role?: string;
    roleList?: string[];
    isAriaHidden?: boolean;
    isTabbable?: boolean;
    isFocusable?: boolean;
    tabindex?: string;
    accesskey?: string;
    src?: string;
    accName?: string;
    accDesc?: string;
    accGroup?: string;
    grouping?: AndiGrouping;
    dangers: string[];
    warnings: string[];
    cautions: string[];
    empty?: { [componentName: string]: string };
}

/** Map of accessible component names to their resolved values. */
interface AndiComponents {
    ariaLabelledby?: string[];
    ariaDescribedby?: string[];
    ariaLabel?: string;
    ariaDescription?: string;
    alt?: string;
    label?: string | string[];
    legend?: string;
    figcaption?: string;
    caption?: string;
    summary?: string;
    svgTitle?: string;
    svgDesc?: string;
    title?: string;
    value?: string;
    placeholder?: string;
    innerText?: string;
    headerText?: string;
    subtree?: AndiComponents[];
    [key: string]: string | string[] | AndiComponents[] | undefined;
}

interface AndiDataConstructor {
    new (element: HTMLElement, skipTAC?: boolean): IAndiData;
    data: IAndiData;
    grab_semantics(element: HTMLElement, data: IAndiData | AndiComponents): void;
    grab_coreProperties(element: HTMLElement): void;
    textAlternativeComputation(root: HTMLElement): void;
    attachDataToElement(element: HTMLElement): void;
    addComp(data: AndiComponents, componentType: string, value: string | string[], skipAdd?: boolean): string;
    getAddOnProps(element: HTMLElement, elementData: IAndiData, additionalProps?: Array<string | [string, string | undefined]>): AddOnProperty[];
}

/**
 * TestPageData stores temporary analysis state for the current test page.
 * Re-instantiated on each module launch (`testPageData = new TestPageData()`).
 * Constructor: andi.js lines 4052-4131.
 */
interface ITestPageData {
    allIds: JQuery;
    allFors: JQuery | string;
    andiElementIndex: number;
    relatedLaserIndex: number;
    numberOfAccessibilityAlertsFound: number;
    pageAlerts: string[];
    disabledElementsCount: number;
    page_using_figure: boolean;
    page_using_fieldset: boolean;
    page_using_titleAttr: boolean;
    page_using_role_group: boolean;
    page_using_role_radiogroup: boolean;
    page_using_role_combobox: boolean;
    page_using_role_listbox: boolean;
    page_using_role_menu: boolean;
    page_using_label: boolean;
    firstLaunchedModulePrep(element: HTMLElement, elementData?: IAndiData): void;
}

interface TestPageDataConstructor {
    new (): ITestPageData;
    /** All elements on the test page. */
    allVisibleElements: JQuery | undefined;
    /** All elements (visible or not) on the test page. */
    allElements: JQuery | undefined;
    /** Whether the page contains tables. */
    page_using_table: boolean;
    /** Whether the page contains captions. */
    page_using_caption: boolean;
    /** Whether the page uses role=group. */
    page_using_role_group: boolean;
    /** Whether the page uses role=radiogroup. */
    page_using_role_radiogroup: boolean;
    /** Whether the page uses role=combobox. */
    page_using_role_combobox: boolean;
    /** Whether the page uses role=listbox. */
    page_using_role_listbox: boolean;
    /** Whether the page uses role=menu or role=menubar. */
    page_using_role_menu: boolean;
    /** Whether the page uses title attributes. */
    page_using_titleAttr: boolean;
}

// ---------------------------------------------------------------------------
// Global variable declarations
// ---------------------------------------------------------------------------

declare var AndiModule: AndiModuleConstructor;
declare var Alert: IAlertConstructor;
declare var AlertButton: IAlertButtonConstructor;
declare var AlertGroup: IAlertGroupConstructor;
declare var AndiData: AndiDataConstructor;
declare var TestPageData: TestPageDataConstructor;

declare var andiResetter: AndiResetter;
declare var andiSettings: AndiSettings;
declare var andiBar: AndiBar;
declare var andiHotkeyList: AndiHotkeyList;
declare var andiCheck: AndiCheck;
declare var andiAlerter: AndiAlerter;
declare var andiLaser: AndiLaser;
declare var andiFocuser: AndiFocuser;
declare var andiUtility: AndiUtility;
declare var andiOverlay: AndiOverlay;

declare var testPageData: ITestPageData;
declare var andiData: IAndiData;

declare var andiVersionNumber: string;
declare var host_url: string;
declare var help_url: string;
declare var icons_url: string;
declare var overlayIcon: string;
declare var findIcon: string;
declare var listIcon: string;
declare var oldIE: boolean;

declare function launchAndi(): void;
declare function andiReady(): void;
declare function init_module(): void;
