import mongoose from 'mongoose';

const { Schema } = mongoose;

const bookingSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    service: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    office: { type: Schema.Types.ObjectId, ref: 'Office', default: null },
    requestedDate: { type: Date, default: null },
    note: { type: String, trim: true, default: null },
    mode: {
      type: String,
      enum: ['link_out', 'request_record'],
      required: true,
    },
    status: {
      type: String,
      enum: ['requested', 'confirmed', 'cancelled'],
      default: 'requested',
    },
    isDemo: { type: Boolean, default: true },
  },
  { timestamps: true },
);

bookingSchema.index({ user: 1 });
bookingSchema.index({ service: 1 });
bookingSchema.index({ status: 1 });

export const Booking = mongoose.model('Booking', bookingSchema);
