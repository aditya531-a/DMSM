// Workout plan data for three difficulty levels
const workouts = [
  {
    id: "beginner",
    level: "Beginner",
    subtitle: "Build Your Foundation",
    description: "Perfect for those just starting their fitness journey. Focus on form and consistency.",
    duration: "4 weeks",
    daysPerWeek: 3,
    restDays: "Tue, Thu, Sat, Sun",
    goals: ["Fat Loss", "Muscle Tone", "Endurance"],
    color: "#39ff14",
    split: "Full Body (3 Days/Week)",
    exercises: [
      { day: "Monday — Full Body A", moves: [
        { name: "Barbell Squats", sets: 3, reps: "10-12", rest: "90s" },
        { name: "Flat Bench Press", sets: 3, reps: "10-12", rest: "90s" },
        { name: "Bent Over Rows", sets: 3, reps: "10-12", rest: "90s" },
        { name: "Overhead Press", sets: 3, reps: "10", rest: "60s" },
        { name: "Plank Hold", sets: 3, reps: "30-45s", rest: "60s" }
      ]},
      { day: "Wednesday — Full Body B", moves: [
        { name: "Deadlifts", sets: 3, reps: "8-10", rest: "120s" },
        { name: "Incline Dumbbell Press", sets: 3, reps: "10-12", rest: "90s" },
        { name: "Lat Pulldowns", sets: 3, reps: "10-12", rest: "90s" },
        { name: "Lunges", sets: 3, reps: "10/leg", rest: "60s" },
        { name: "Bicycle Crunches", sets: 3, reps: "15", rest: "60s" }
      ]},
      { day: "Friday — Full Body C", moves: [
        { name: "Leg Press", sets: 3, reps: "12", rest: "90s" },
        { name: "Dumbbell Flyes", sets: 3, reps: "12", rest: "60s" },
        { name: "Cable Rows", sets: 3, reps: "12", rest: "90s" },
        { name: "Lateral Raises", sets: 3, reps: "12", rest: "60s" },
        { name: "Russian Twists", sets: 3, reps: "20", rest: "60s" }
      ]}
    ]
  },
  {
    id: "intermediate",
    level: "Intermediate",
    subtitle: "Push Your Limits",
    description: "For those with 6+ months of training experience. Increased volume and intensity.",
    duration: "8 weeks",
    daysPerWeek: 5,
    restDays: "Thu, Sun",
    goals: ["Muscle Gain", "Strength", "Fat Loss"],
    color: "#ff6b35",
    split: "Push / Pull / Legs (5 Days/Week)",
    exercises: [
      { day: "Monday — Push", moves: [
        { name: "Bench Press", sets: 4, reps: "8-10", rest: "90s" },
        { name: "Overhead Press", sets: 4, reps: "8-10", rest: "90s" },
        { name: "Incline Dumbbell Press", sets: 3, reps: "10-12", rest: "60s" },
        { name: "Cable Flyes", sets: 3, reps: "12-15", rest: "60s" },
        { name: "Tricep Dips", sets: 3, reps: "12", rest: "60s" },
        { name: "Skull Crushers", sets: 3, reps: "10-12", rest: "60s" }
      ]},
      { day: "Tuesday — Pull", moves: [
        { name: "Barbell Rows", sets: 4, reps: "8-10", rest: "90s" },
        { name: "Pull-ups", sets: 4, reps: "8-10", rest: "90s" },
        { name: "Face Pulls", sets: 3, reps: "15", rest: "60s" },
        { name: "Barbell Curls", sets: 3, reps: "10-12", rest: "60s" },
        { name: "Hammer Curls", sets: 3, reps: "10-12", rest: "60s" },
        { name: "Rear Delt Flyes", sets: 3, reps: "12", rest: "60s" }
      ]},
      { day: "Wednesday — Legs", moves: [
        { name: "Barbell Squats", sets: 4, reps: "8-10", rest: "120s" },
        { name: "Romanian Deadlifts", sets: 4, reps: "8-10", rest: "90s" },
        { name: "Leg Press", sets: 3, reps: "12", rest: "90s" },
        { name: "Leg Curls", sets: 3, reps: "12", rest: "60s" },
        { name: "Calf Raises", sets: 4, reps: "15", rest: "60s" },
        { name: "Leg Extensions", sets: 3, reps: "12", rest: "60s" }
      ]},
      { day: "Friday — Upper", moves: [
        { name: "Incline Bench Press", sets: 4, reps: "8-10", rest: "90s" },
        { name: "Weighted Pull-ups", sets: 4, reps: "6-8", rest: "120s" },
        { name: "Dumbbell Shoulder Press", sets: 3, reps: "10", rest: "60s" },
        { name: "Cable Rows", sets: 3, reps: "10-12", rest: "60s" },
        { name: "Lateral Raises", sets: 4, reps: "12", rest: "45s" },
        { name: "Superset: Curls + Pushdowns", sets: 3, reps: "12", rest: "60s" }
      ]},
      { day: "Saturday — Lower", moves: [
        { name: "Front Squats", sets: 4, reps: "8", rest: "120s" },
        { name: "Hip Thrusts", sets: 4, reps: "10-12", rest: "90s" },
        { name: "Walking Lunges", sets: 3, reps: "12/leg", rest: "60s" },
        { name: "Leg Curls", sets: 3, reps: "12", rest: "60s" },
        { name: "Standing Calf Raises", sets: 4, reps: "15", rest: "45s" },
        { name: "Ab Rollouts", sets: 3, reps: "10", rest: "60s" }
      ]}
    ]
  },
  {
    id: "advanced",
    level: "Advanced",
    subtitle: "Unleash Your Beast",
    description: "For experienced lifters pushing for maximum performance. High intensity, high volume.",
    duration: "12 weeks",
    daysPerWeek: 6,
    restDays: "Sunday",
    goals: ["Strength", "Muscle Gain", "Endurance", "Power"],
    color: "#ff2d55",
    split: "Push / Pull / Legs × 2 (6 Days/Week)",
    exercises: [
      { day: "Monday — Heavy Push", moves: [
        { name: "Bench Press (Heavy)", sets: 5, reps: "5", rest: "180s" },
        { name: "Overhead Press", sets: 4, reps: "6-8", rest: "120s" },
        { name: "Weighted Dips", sets: 4, reps: "8-10", rest: "90s" },
        { name: "Incline DB Press", sets: 4, reps: "8-10", rest: "90s" },
        { name: "Cable Flyes", sets: 3, reps: "12-15", rest: "60s" },
        { name: "Close Grip Bench", sets: 3, reps: "10", rest: "60s" },
        { name: "Overhead Tricep Ext.", sets: 3, reps: "12", rest: "60s" }
      ]},
      { day: "Tuesday — Heavy Pull", moves: [
        { name: "Deadlifts (Heavy)", sets: 5, reps: "5", rest: "180s" },
        { name: "Weighted Pull-ups", sets: 4, reps: "6-8", rest: "120s" },
        { name: "Barbell Rows", sets: 4, reps: "6-8", rest: "90s" },
        { name: "T-Bar Rows", sets: 3, reps: "10", rest: "90s" },
        { name: "Face Pulls", sets: 4, reps: "15", rest: "60s" },
        { name: "Barbell Curls", sets: 4, reps: "8-10", rest: "60s" },
        { name: "Incline DB Curls", sets: 3, reps: "10", rest: "60s" }
      ]},
      { day: "Wednesday — Heavy Legs", moves: [
        { name: "Back Squats (Heavy)", sets: 5, reps: "5", rest: "180s" },
        { name: "Romanian Deadlifts", sets: 4, reps: "8", rest: "120s" },
        { name: "Bulgarian Split Squats", sets: 4, reps: "8/leg", rest: "90s" },
        { name: "Leg Press", sets: 4, reps: "10-12", rest: "90s" },
        { name: "Leg Curls", sets: 3, reps: "12", rest: "60s" },
        { name: "Standing Calf Raises", sets: 5, reps: "12-15", rest: "45s" },
        { name: "Hanging Leg Raises", sets: 4, reps: "12", rest: "60s" }
      ]},
      { day: "Thursday — Volume Push", moves: [
        { name: "Incline Barbell Press", sets: 4, reps: "8-10", rest: "90s" },
        { name: "DB Shoulder Press", sets: 4, reps: "10", rest: "90s" },
        { name: "Chest Dips", sets: 3, reps: "12-15", rest: "60s" },
        { name: "Pec Deck Flyes", sets: 3, reps: "12-15", rest: "60s" },
        { name: "Lateral Raises", sets: 5, reps: "12-15", rest: "45s" },
        { name: "Rope Pushdowns", sets: 4, reps: "12-15", rest: "45s" }
      ]},
      { day: "Friday — Volume Pull", moves: [
        { name: "Chest Supported Rows", sets: 4, reps: "10-12", rest: "90s" },
        { name: "Lat Pulldowns", sets: 4, reps: "10-12", rest: "90s" },
        { name: "Cable Rows", sets: 3, reps: "12", rest: "60s" },
        { name: "Reverse Pec Deck", sets: 4, reps: "12-15", rest: "45s" },
        { name: "Preacher Curls", sets: 3, reps: "10-12", rest: "60s" },
        { name: "Concentration Curls", sets: 3, reps: "10", rest: "45s" }
      ]},
      { day: "Saturday — Volume Legs", moves: [
        { name: "Front Squats", sets: 4, reps: "8-10", rest: "120s" },
        { name: "Hip Thrusts", sets: 4, reps: "10-12", rest: "90s" },
        { name: "Walking Lunges", sets: 3, reps: "12/leg", rest: "60s" },
        { name: "Leg Extensions", sets: 4, reps: "12-15", rest: "45s" },
        { name: "Seated Calf Raises", sets: 4, reps: "15-20", rest: "45s" },
        { name: "Cable Woodchops", sets: 3, reps: "12/side", rest: "60s" }
      ]}
    ]
  }
];

export default workouts;
