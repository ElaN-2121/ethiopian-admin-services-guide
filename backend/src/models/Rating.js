import mongoose from 'mongoose';

const { Schema } = mongoose;

const ratingSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    clarity: { type: Number, required: true, min: 1, max: 5 },
    time: { type: Number, required: true, min: 1, max: 5 },
    cost: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, trim: true, default: null },
    status: {
      type: String,
      enum: ['visible', 'hidden'],
      default: 'visible',
    },
  },
  { timestamps: true },
);

// Run 08 requirement: one rating per user per service.
ratingSchema.index({ user: 1, service: 1 }, { unique: true });
ratingSchema.index({ service: 1, status: 1 });
ratingSchema.index({ user: 1 });

export const Rating = mongoose.model('Rating', ratingSchema);
