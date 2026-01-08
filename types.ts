
export interface FileContent {
  path: string;
  description: string;
  language: string;
  content: string;
}

export enum TabType {
  INSTALLATION = 'installation',
  ARCHITECTURE = 'architecture',
  DATABASE = 'database',
  CODE = 'code',
  TESTING = 'testing'
}
