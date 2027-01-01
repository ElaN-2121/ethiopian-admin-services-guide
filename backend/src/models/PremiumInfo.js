import mongoose from 'mongoose';

const { Schema } = mongoose;

const premiumInfoSchema = new Schema(
  {
    // Uniqueness of service (1:1 vs per-office) is tracked in docs/NEEDS.md.
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    office: { type: Schema.Types.ObjectId, ref: 'Office', default: null },
    windowNumber: { type: String, trim: true, default: null },
    floor: { type: String, trim: true, default: null },
    note: { type: String, trim: true, default: null },
    bookingSystemUrl: { type: String, trim: true, default: null },
    isDemo: { type: Boolean, default: true },
  },
  { timestamps: true },
);

premiumInfoSchema.index({ service: 1 });
premiumInfoSchema.index({ office: 1 });

export const PremiumInfo = mongoose.model('PremiumInfo', premiumInfoSchema);
