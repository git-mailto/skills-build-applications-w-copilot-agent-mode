import { Router } from 'express';
import { apiBaseUrl } from '../config/api';
import Activity from '../models/Activity';
import LeaderboardEntry from '../models/LeaderboardEntry';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

const router = Router();

function handleRouteError(response: import('express').Response, error: unknown) {
  console.error('API route failed', error);
  response.status(500).json({ message: 'Unable to load OctoFit data' });
}

router.get('/', (_request, response) => {
  response.json({
    name: 'OctoFit Tracker API',
    baseUrl: apiBaseUrl,
    endpoints: {
      users: `${apiBaseUrl}/api/users/`,
      teams: `${apiBaseUrl}/api/teams/`,
      activities: `${apiBaseUrl}/api/activities/`,
      leaderboard: `${apiBaseUrl}/api/leaderboard/`,
      workouts: `${apiBaseUrl}/api/workouts/`,
    },
  });
});

router.get('/users/', async (_request, response) => {
  try {
    const users = await User.find().sort({ name: 1 }).lean();
    response.json(users);
  } catch (error) {
    handleRouteError(response, error);
  }
});

router.get('/teams/', async (_request, response) => {
  try {
    const teams = await Team.find().sort({ name: 1 }).lean();
    response.json(teams);
  } catch (error) {
    handleRouteError(response, error);
  }
});

router.get('/activities/', async (_request, response) => {
  try {
    const activities = await Activity.find().sort({ activityDate: -1 }).lean();
    response.json(activities);
  } catch (error) {
    handleRouteError(response, error);
  }
});

router.get('/leaderboard/', async (_request, response) => {
  try {
    const leaderboard = await LeaderboardEntry.find().sort({ rank: 1 }).lean();
    response.json(leaderboard);
  } catch (error) {
    handleRouteError(response, error);
  }
});

router.get('/workouts/', async (_request, response) => {
  try {
    const workouts = await Workout.find().sort({ level: 1, title: 1 }).lean();
    response.json(workouts);
  } catch (error) {
    handleRouteError(response, error);
  }
});

export default router;