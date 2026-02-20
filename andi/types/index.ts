export interface AndiConfig {
  hostUrl: string;
  helpUrl: string;
  iconsUrl: string;
  version: string;
}

export interface AndiModuleDefinition {
  letter: string;
  version: string;
  analyze: () => void;
  results: () => void;
}

export interface AndiElementData {
  index: number;
  accessibleName: string;
  accessibleDescription: string;
  tagName: string;
  role: string;
  tabIndex: number;
}
