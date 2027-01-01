import mongoose from 'mongoose';

const { Schema } = mongoose;

const requiredDocumentSchema = new Schema(
  {
    nameEn: { type: String, required: true, trim: true },
    nameAm: { type: String, trim: true, default: null },
    note: { type: String, trim: true, default: null },
  },
  { _id: false },
);

const feeSchema = new Schema(
  {
    label: { type: String, required: true, trim: true },
    amountEtb: { type: Number, default: null },
    note: { type: String, trim: true, default: null },
  },
  { _id: false },
);

const stepSchema = new Schema(
  {
    order: { type: Number, required: true },
    textEn: { type: String, required: true, trim: true },
    textAm: { type: String, trim: true, default: null },
  },
  { _id: false },
);

const sourceSchema = new Schema(
  {
    title: { type: String, trim: true, default: null },
    url: { type: String, trim: true, default: null },
  },
  { _id: false },
);

const serviceSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    nameEn: { type: String, required: true, trim: true },
    nameAm: { type: String, trim: true, default: null },
    category: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ['active', 'coming_soon'],
      default: 'active',
    },
    summaryEn: { type: String, trim: true, default: null },
    summaryAm: { type: String, trim: true, default: null },
    requiredDocuments: [requiredDocumentSchema],
    fees: [feeSchema],
    processingTime: { type: String, trim: true, default: null },
    steps: [stepSchema],
    office: { type: Schema.Types.ObjectId, ref: 'Office', default: null },
    source: { type: sourceSchema, default: null },
    lastVerified: { type: Date, default: null },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true },
);

serviceSchema.index({ status: 1, category: 1 });
serviceSchema.index({
  nameEn: 'text',
  nameAm: 'text',
  summaryEn: 'text',
  summaryAm: 'text',
  category: 'text',
});

export const Service = mongoose.model('Service', serviceSchema);
