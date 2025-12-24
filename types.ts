
import { Video } from '@google/genai';

export type DatabaseType = 
  | 'postgresql' 
  | 'mysql' 
  | 'mongodb' 
  | 'sqlite' 
  | 'sqlserver' 
  | 'oracle' 
  | 'autodetect';

export type TargetFormat = 
  | 'postgresql' 
  | 'mysql' 
  | 'sqlserver' 
  | 'oracle' 
  | 'generic';

export interface ConversionOptions {
  beautify: boolean;
  removeComments: boolean;
  includeCreate: boolean;
  includeInsert: boolean;
  splitByTable: boolean;
  encoding: 'UTF-8' | 'ISO-8859-1' | 'Windows-1252';
}

export interface TableSummary {
  name: string;
  rowCount: number;
  columns: string[];
}

export interface ConversionResult {
  sql: string;
  tables: TableSummary[];
  insertCount: number;
  originalSize: number;
  convertedSize: number;
  detectedType: DatabaseType;
}

export enum AppStatus {
  IDLE,
  PROCESSING,
  SUCCESS,
  ERROR
}

/**
 * Video generation related types
 */

// AspectRatio values compatible with Gemini API requirements.
export enum AspectRatio {
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16',
}

// Resolution values compatible with Gemini API requirements.
export enum Resolution {
  P720 = '720p',
  P1080 = '1080p',
}

// Model names for Veo video generation.
export enum VeoModel {
  VEO = 'veo-3.1-generate-preview',
  VEO_FAST = 'veo-3.1-fast-generate-preview',
}

// Modes for video generation as used in the UI.
export enum GenerationMode {
  TEXT_TO_VIDEO = 'Text to Video',
  FRAMES_TO_VIDEO = 'Frames to Video',
  REFERENCES_TO_VIDEO = 'References to Video',
  EXTEND_VIDEO = 'Extend Video',
}

// Interface for uploaded image files with base64 data for API consumption.
export interface ImageFile {
  file: File;
  base64: string;
}

// Interface for uploaded video files with base64 data for API consumption.
export interface VideoFile {
  file: File;
  base64: string;
}

// Parameters for the video generation service call.
export interface GenerateVideoParams {
  prompt?: string;
  model: VeoModel;
  aspectRatio: AspectRatio;
  resolution: Resolution;
  mode: GenerationMode;
  startFrame?: ImageFile | null;
  endFrame?: ImageFile | null;
  referenceImages?: ImageFile[];
  styleImage?: ImageFile | null;
  inputVideo?: VideoFile | null;
  inputVideoObject?: Video | null;
  isLooping?: boolean;
}
