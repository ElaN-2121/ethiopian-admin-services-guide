import mongoose from 'mongoose';

const { Schema } = mongoose;

const timelineEntrySchema = new Schema(
  {
    // Allowed values are tracked in docs/NEEDS.md (no enum invented).
    status: { type: String, required: true },
    note: { type: String, trim: true, default: null },
    at: { type: Date, default: Date.now },
  },
  { _id: false },
);

const paymentSchema = new Schema(
  {
    amountEtb: { type: Number, default: null },
    simulated: { type: Boolean, default: true },
    // Allowed values are tracked in docs/NEEDS.md (no enum invented).
    status: { type: String, default: null },
  },
  { _id: false },
);

const handlerRequestSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    note: { type: String, trim: true, default: null },
    status: {
      type: String,
      enum: ['submitted', 'assigned', 'in_progress', 'completed', 'cancelled'],
      default: 'submitted',
    },
    assignedHandler: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    timeline: [timelineEntrySchema],
    payment: { type: paymentSchema, default: null },
    isDemo: { type: Boolean, default: true },
  },
  { timestamps: true },
);

handlerRequestSchema.index({ user: 1 });
handlerRequestSchema.index({ assignedHandler: 1 });
handlerRequestSchema.index({ status: 1 });

export const HandlerRequest = mongoose.model('HandlerRequest', handlerRequestSchema);
