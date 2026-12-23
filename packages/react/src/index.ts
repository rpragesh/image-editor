/**
 * @rageshpikalmunde/rp-image-editor-react
 * React wrapper for the rp-image-editor plugin
 */

// Component
export { RpImageEditorComponent } from './RpImageEditor.js';
export type { RpImageEditorProps } from './RpImageEditor.js';

// Hook
export { useRpImageEditor } from './useRpImageEditor.js';

// Re-export types from core
export type {
  RpEditorConfig,
  RpEditorTheme,
  RpEditorResult,
  RpMultiEditorItemResult,
  CropAspectRatio,
  EditorMode,
} from '@rageshpikalmunde/rp-image-editor';
