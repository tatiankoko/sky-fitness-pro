export type CourseType = {
  _id: string;
  nameRU: string;
  nameEN: string;
  order: number;
  description: string;
  directions: string[];
  fitting: string[];
  difficulty: string;
  durationInDays: number;
  dailyDurationInMinutes: {
    from: number;
    to: number;
  };
  workouts: string[];
};

export type CourseProgressType = {
  courseId: string;
  courseCompleted: boolean;
  workoutsProgress: WorkoutProgressType[];
};

export type CourseWorkoutType = {
  courseId: string;
  workouts: WorkoutType[];
};

export type WorkoutProgressType = {
  workoutId: string;
  workoutCompleted: boolean;
  progressData: number[];
};

export type WorkoutType = {
  _id: string;
  name: string;
  video: string;
  exercises: Exercise[];
};

export type Exercise = {
  name: string;
  quantity: number;
  _id: string;
};

export type userType = {
  email: string;
  password: string;
};

export enum CourseInfo {
  durationInDays,
  dailyDurationInMinutes,
  difficulty,
}
