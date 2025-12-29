import mongoose, { Document, Schema } from 'mongoose';

export interface ITemplateDocument extends Document {
  templateId: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  version: string;
  thumbnail: string;
  previewUrl: string;
  features: string[];
  pages: { name: string; file: string }[];
  configSchema: Record<string, any>;
  defaultConfig: Record<string, any>;
  sourcePath: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const templateSchema = new Schema<ITemplateDocument>(
  {
    templateId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    name: {
      type: String,
      required: [true, 'Template name is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Description is required']
    },
    category: {
      type: String,
      required: true,
      enum: ['restaurant', 'portfolio', 'business', 'ecommerce', 'landing', 'dashboard', 'coming-soon', 'other']
    },
    tags: [{
      type: String,
      trim: true
    }],
    version: {
      type: String,
      default: '1.0.0'
    },
    thumbnail: {
      type: String,
      default: ''
    },
    previewUrl: {
      type: String,
      default: ''
    },
    features: [{
      type: String
    }],
    pages: [{
      name: String,
      file: String
    }],
    configSchema: {
      type: Schema.Types.Mixed,
      default: {}
    },
    defaultConfig: {
      type: Schema.Types.Mixed,
      default: {}
    },
    sourcePath: {
      type: String,
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Index for search
templateSchema.index({ name: 'text', description: 'text', tags: 'text' });

export const Template = mongoose.model<ITemplateDocument>('Template', templateSchema);
