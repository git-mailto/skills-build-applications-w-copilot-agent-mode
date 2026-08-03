import { Schema, model } from 'mongoose';

const workoutSchema = new Schema(
  {
    workoutId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    level: { type: String, enum: ['beginner', 'intermediate', 'advanced'], required: true },
    focusArea: { type: String, required: true },
    durationMinutes: { type: Number, required: true, min: 1 },
    description: { type: String, required: true },
  },
  { timestamps: true },
);

export default model('Workout', workoutSchema);