import mongoose from 'mongoose';

const { Schema } = mongoose;

const serviceRequestSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true, default: null },
    // Type (Boolean vs String) is not specified in contract-v1.md; see docs/NEEDS.md.
    officeKnown: { type: Schema.Types.Mixed, default: null },
    status: {
      type: String,
      enum: ['pending', 'added', 'deferred', 'rejected'],
      default: 'pending',
    },
    adminNote: { type: String, trim: true, default: null },
    decidedBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    decidedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

serviceRequestSchema.index({ user: 1 });
serviceRequestSchema.index({ status: 1 });

export const ServiceRequest = mongoose.model('ServiceRequest', serviceRequestSchema);
