import mongoose, { Document, Schema } from 'mongoose';

export interface IDeployedTemplateDocument extends Document {
  userId: mongoose.Types.ObjectId;
  templateId: mongoose.Types.ObjectId;
  projectName: string;
  customConfig: Record<string, any>;
  deploymentUrl: string;
  customDomain?: string;
  githubRepo: string;
  status: 'pending' | 'deployed' | 'failed' | 'updating';
  lastDeployedAt?: Date;
  deploymentLogs: string[];
  createdAt: Date;
  updatedAt: Date;
}

const deployedTemplateSchema = new Schema<IDeployedTemplateDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    templateId: {
      type: Schema.Types.ObjectId,
      ref: 'Template',
      required: true
    },
    projectName: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true
    },
    customConfig: {
      type: Schema.Types.Mixed,
      default: {}
    },
    deploymentUrl: {
      type: String,
      default: ''
    },
    customDomain: {
      type: String,
      trim: true
    },
    githubRepo: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['pending', 'deployed', 'failed', 'updating'],
      default: 'pending'
    },
    lastDeployedAt: Date,
    deploymentLogs: [{
      type: String
    }]
  },
  {
    timestamps: true
  }
);

// Compound index for user's deployed templates
deployedTemplateSchema.index({ userId: 1, templateId: 1 });

export const DeployedTemplate = mongoose.model<IDeployedTemplateDocument>('DeployedTemplate', deployedTemplateSchema);
