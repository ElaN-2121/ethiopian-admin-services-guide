import mongoose from 'mongoose';

const { Schema } = mongoose;

const feedbackSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', default: null },
    type: {
      type: String,
      enum: ['error_report', 'suggestion'],
      required: true,
    },
    message: { type: String, required: true, trim: true },
    // Allowed values are tracked in docs/NEEDS.md (no enum invented).
    status: { type: String, default: null },
  },
  { timestamps: true },
);

feedbackSchema.index({ status: 1 });
feedbackSchema.index({ type: 1 });

export const Feedback = mongoose.model('Feedback', feedbackSchema);
