import { Schema, model } from 'mongoose';

const userSchema = new Schema(
  {
    userId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ['student', 'coach'], required: true },
    grade: { type: Number, min: 9, max: 12 },
    teamId: { type: String, required: true },
    fitnessGoal: { type: String, required: true },
  },
  { timestamps: true },
);

export default model('User', userSchema);