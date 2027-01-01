import mongoose from 'mongoose';

const { Schema } = mongoose;

const stripSensitiveFields = (_doc, ret) => {
  delete ret.passwordHash;
  return ret;
};

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ['user', 'handler', 'admin'],
      default: 'user',
    },
    plan: {
      type: String,
      enum: ['basic', 'premium'],
      default: 'basic',
    },
    // Allowed values are tracked in docs/NEEDS.md (en, am used in UI).
    language: { type: String, default: 'en' },
    isDemo: { type: Boolean, default: false },
    // v2 additions
    phone: { type: String, trim: true, default: null },
    savedServices: [{ type: Schema.Types.ObjectId, ref: 'Service' }],
  },
  {
    timestamps: true,
    toJSON: { transform: stripSensitiveFields },
    toObject: { transform: stripSensitiveFields },
  },
);

export const User = mongoose.model('User', userSchema);
