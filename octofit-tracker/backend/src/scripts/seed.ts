import mongoose from 'mongoose';
import Activity from '../models/Activity';
import LeaderboardEntry from '../models/LeaderboardEntry';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');
    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    await Team.insertMany([
      {
        teamId: 'team-velocity',
        name: 'Velocity Vipers',
        coach: 'Paul Octo',
        motto: 'Move with purpose',
        memberCount: 18,
      },
      {
        teamId: 'team-summit',
        name: 'Summit Sprinters',
        coach: 'Jessica Cat',
        motto: 'Climb one rep at a time',
        memberCount: 16,
      },
      {
        teamId: 'team-harbor',
        name: 'Harbor Hustle',
        coach: 'Mona Octocat',
        motto: 'Steady effort, strong finish',
        memberCount: 15,
      },
    ]);

    await User.insertMany([
      {
        userId: 'student-avery',
        name: 'Avery Johnson',
        email: 'avery.johnson@mergington.edu',
        role: 'student',
        grade: 10,
        teamId: 'team-velocity',
        fitnessGoal: 'Improve mile time before spring tryouts',
      },
      {
        userId: 'student-riley',
        name: 'Riley Chen',
        email: 'riley.chen@mergington.edu',
        role: 'student',
        grade: 11,
        teamId: 'team-summit',
        fitnessGoal: 'Build consistent weekly strength habits',
      },
      {
        userId: 'student-jordan',
        name: 'Jordan Patel',
        email: 'jordan.patel@mergington.edu',
        role: 'student',
        grade: 9,
        teamId: 'team-harbor',
        fitnessGoal: 'Stay active outside PE class',
      },
      {
        userId: 'coach-paul',
        name: 'Paul Octo',
        email: 'paul.octo@mergington.edu',
        role: 'coach',
        teamId: 'team-velocity',
        fitnessGoal: 'Support every student with personal feedback',
      },
    ]);

    await Activity.insertMany([
      {
        activityId: 'activity-001',
        userId: 'student-avery',
        type: 'running',
        title: 'Track interval practice',
        durationMinutes: 35,
        distanceMiles: 3.2,
        points: 180,
        activityDate: new Date('2026-07-29T14:45:00Z'),
      },
      {
        activityId: 'activity-002',
        userId: 'student-riley',
        type: 'strength',
        title: 'Lower-body strength circuit',
        durationMinutes: 30,
        points: 150,
        activityDate: new Date('2026-07-30T15:10:00Z'),
      },
      {
        activityId: 'activity-003',
        userId: 'student-jordan',
        type: 'walking',
        title: 'Neighborhood evening walk',
        durationMinutes: 42,
        distanceMiles: 2.1,
        points: 126,
        activityDate: new Date('2026-07-31T22:05:00Z'),
      },
      {
        activityId: 'activity-004',
        userId: 'student-avery',
        type: 'cycling',
        title: 'Bike commute challenge',
        durationMinutes: 25,
        distanceMiles: 4.8,
        points: 135,
        activityDate: new Date('2026-08-01T13:30:00Z'),
      },
    ]);

    await LeaderboardEntry.insertMany([
      {
        userId: 'student-avery',
        name: 'Avery Johnson',
        teamId: 'team-velocity',
        rank: 1,
        totalPoints: 315,
        weeklyMinutes: 60,
      },
      {
        userId: 'student-riley',
        name: 'Riley Chen',
        teamId: 'team-summit',
        rank: 2,
        totalPoints: 150,
        weeklyMinutes: 30,
      },
      {
        userId: 'student-jordan',
        name: 'Jordan Patel',
        teamId: 'team-harbor',
        rank: 3,
        totalPoints: 126,
        weeklyMinutes: 42,
      },
    ]);

    await Workout.insertMany([
      {
        workoutId: 'workout-001',
        title: 'Beginner Cardio Builder',
        level: 'beginner',
        focusArea: 'cardio',
        durationMinutes: 20,
        description: 'A low-pressure walk and jog session for building stamina.',
      },
      {
        workoutId: 'workout-002',
        title: 'After-School Strength Circuit',
        level: 'intermediate',
        focusArea: 'strength',
        durationMinutes: 30,
        description: 'Bodyweight squats, lunges, planks, and push-up progressions.',
      },
      {
        workoutId: 'workout-003',
        title: 'Recovery Mobility Flow',
        level: 'beginner',
        focusArea: 'mobility',
        durationMinutes: 15,
        description: 'Gentle stretching and mobility work for rest days.',
      },
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
