import { Schema, model } from 'mongoose';

const activitySchema = new Schema(
  {
    activityId: { type: String, required: true, unique: true },
    userId: { type: String, required: true },
    type: {
      type: String,
      enum: ['running', 'walking', 'strength', 'cycling', 'mobility'],
      required: true,
    },
    title: { type: String, required: true },
    durationMinutes: { type: Number, required: true, min: 1 },
    distanceMiles: { type: Number, min: 0 },
    points: { type: Number, required: true, min: 0 },
    activityDate: { type: Date, required: true },
  },
  { timestamps: true },
);

export default model('Activity', activitySchema);