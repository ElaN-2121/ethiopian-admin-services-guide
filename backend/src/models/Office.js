import mongoose from 'mongoose';

const { Schema } = mongoose;

const officeSchema = new Schema(
  {
    nameEn: { type: String, required: true, trim: true },
    nameAm: { type: String, trim: true, default: null },
    address: { type: String, trim: true, default: null },
    city: { type: String, trim: true, default: null },
    subcity: { type: String, trim: true, default: null },
    location: {
      type: new Schema(
        {
          lat: { type: Number },
          lng: { type: Number },
        },
        { _id: false },
      ),
      default: null,
    },
    hoursNote: { type: String, trim: true, default: null },
  },
  { timestamps: true },
);

export const Office = mongoose.model('Office', officeSchema);
