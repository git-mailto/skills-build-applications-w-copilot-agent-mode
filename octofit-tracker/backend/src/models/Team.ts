import { Schema, model } from 'mongoose';

const teamSchema = new Schema(
  {
    teamId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    coach: { type: String, required: true },
    motto: { type: String, required: true },
    memberCount: { type: Number, required: true, min: 0 },
  },
  { timestamps: true },
);

export default model('Team', teamSchema);