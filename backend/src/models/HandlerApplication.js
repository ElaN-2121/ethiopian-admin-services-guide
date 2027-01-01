import mongoose from 'mongoose';

const { Schema } = mongoose;

const documentSchema = new Schema({
  type: {
    type: String,
    enum: ['experience', 'workplaces', 'education', 'fayda'],
    required: true,
  },
  storedName: { type: String, required: true },
  originalName: { type: String, required: true },
  mime: { type: String, required: true },
  size: { type: Number, required: true },
});

const handlerApplicationSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    bio: { type: String, trim: true, default: null },
    servicesOffered: [{ type: Schema.Types.ObjectId, ref: 'Service' }],
    feeEtb: { type: Number, default: null },
    documents: [documentSchema],
    status: {
      type: String,
      enum: ['submitted', 'under_review', 'approved', 'rejected', 'suspended'],
      default: 'submitted',
    },
    reviewReason: { type: String, trim: true, default: null },
    reviewedBy: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    reviewerType: {
      type: String,
      enum: ['human', 'ai'],
      default: null,
    },
    reviewedAt: { type: Date, default: null },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true },
);

handlerApplicationSchema.index({ user: 1 });
handlerApplicationSchema.index({ status: 1 });

export const HandlerApplication = mongoose.model('HandlerApplication', handlerApplicationSchema);
