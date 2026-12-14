// All the website content lives here.
// Pages import these arrays and use .map() to render cards.

export const stats = [
  { id: 1, number: '500+', label: 'Happy Members' },
  { id: 2, number: '20+', label: 'Professional Trainers' },
  { id: 3, number: '15+', label: 'Fitness Programs' },
  { id: 4, number: '8+', label: 'Years Experience' },
]

// Shown on the Home page ("Popular Programs" section)
export const popularPrograms = [
  {
    id: 1,
    name: 'Strength Training',
    description: 'Build strength and muscle with structured workouts.',
    image: '/images/program_strength.jpg',
  },
  {
    id: 2,
    name: 'Cardio Fitness',
    description: 'Improve endurance and cardiovascular health.',
    image: '/images/program_cardio.jpg',
  },
  {
    id: 3,
    name: 'Personal Training',
    description: 'Get one-on-one guidance from professional trainers.',
    image: '/images/program_personal.jpg',
  },
  {
    id: 4,
    name: 'Yoga & Flexibility',
    description: 'Improve flexibility, balance and mental wellness.',
    image: '/images/program_yoga.jpg',
  },
]

// Categories used by the filter buttons on the Programs page
export const categories = ['All', 'Strength', 'Cardio', 'Flexibility', 'Weight Loss']

// Full list shown on the Programs page
export const programs = [
  {
    id: 1,
    name: 'Strength Training',
    category: 'Strength',
    description: 'Lift with proper technique and progressive plans to build real strength and muscle.',
    duration: '60 min',
    level: 'Intermediate',
    image: '/images/program_strength.jpg',
  },
  {
    id: 2,
    name: 'Cardio',
    category: 'Cardio',
    description: 'Treadmills, bikes and rowers to boost your stamina and heart health.',
    duration: '45 min',
    level: 'Beginner',
    image: '/images/program_cardio.jpg',
  },
  {
    id: 3,
    name: 'CrossFit',
    category: 'Cardio',
    description: 'High-intensity functional workouts that combine power, speed and endurance.',
    duration: '50 min',
    level: 'Advanced',
    image: '/images/program_crossfit.jpg',
  },
  {
    id: 4,
    name: 'Yoga',
    category: 'Flexibility',
    description: 'Gentle flows and stretches that improve flexibility, balance and focus.',
    duration: '60 min',
    level: 'Beginner',
    image: '/images/program_yoga.jpg',
  },
  {
    id: 5,
    name: 'Personal Training',
    category: 'Strength',
    description: 'One-on-one sessions with a coach and a plan built just for your goals.',
    duration: '60 min',
    level: 'All Levels',
    image: '/images/program_personal.jpg',
  },
  {
    id: 6,
    name: 'Weight Loss',
    category: 'Weight Loss',
    description: 'Fat-burning HIIT classes plus simple habits to help you lose weight safely.',
    duration: '45 min',
    level: 'Beginner',
    image: '/images/program_weightloss.jpg',
  },
]


export const features = [
  {
    id: 1,
    icon: '🏋️',
    title: 'Professional Trainers',
    description: 'Certified coaches who guide, motivate and keep you safe.',
  },
  {
    id: 2,
    icon: '⚙️',
    title: 'Modern Equipment',
    description: 'Top-quality machines, free weights and functional zones.',
  },
  {
    id: 3,
    icon: '🕒',
    title: 'Flexible Schedule',
    description: 'Open early to late, seven days a week, to fit your life.',
  },
  {
    id: 4,
    icon: '🤝',
    title: 'Respect',
    description: 'Everyone is welcome, whatever their level.',
  },
  {
    id: 5,
    icon: '🎯',
    title: 'Results',
    description: 'Clear goals, honest progress, real change.',
  },
  {
    id: 6,
    icon: '🌱',
    title: 'Growth',
    description: 'Stronger bodies and stronger minds.',
  },
]

export const trainers = [
  {
    id: 1,
    name: 'Michael Johnson',
    specialty: 'Strength Coach',
    experience: '8 years experience',
    description: 'Helps members lift heavier with safe technique and smart programming.',
    image: '/images/trainer_michael.jpg',
  },
  {
    id: 2,
    name: 'Emma Wilson',
    specialty: 'Yoga Instructor',
    experience: '6 years experience',
    description: 'Teaches calm, mindful yoga for flexibility, posture and stress relief.',
    image: '/images/trainer_emma.jpg',
  },
  {
    id: 3,
    name: 'David Brown',
    specialty: 'Personal Trainer',
    experience: '10 years experience',
    description: 'Creates personal plans that fit your body, schedule and goals.',
    image: '/images/trainer_david.jpg',
  },
  {
    id: 4,
    name: 'Sophia Miller',
    specialty: 'Cardio Coach',
    experience: '5 years experience',
    description: 'Brings high energy to every class to boost your endurance.',
    image: '/images/trainer_sophia.jpg',
  },
]

export const pricingPlans = [
  {
    id: 1,
    name: 'Basic',
    price: 19,
    features: ['Gym access', 'Locker access', 'Free Wi-Fi'],
    buttonText: 'Choose Basic',
    popular: false,
  },
  {
    id: 2,
    name: 'Standard',
    price: 39,
    features: [
      'Everything in Basic',
      'Group classes',
      'Fitness assessment',
      'Personal workout plan',
    ],
    buttonText: 'Choose Standard',
    popular: true, // shows the "Most Popular" badge
  },
  {
    id: 3,
    name: 'Premium',
    price: 69,
    features: [
      'Everything in Standard',
      'Personal trainer',
      'Nutrition guidance',
      'Priority support',
    ],
    buttonText: 'Choose Premium',
    popular: false,
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Sarah M.',
    role: 'Member since 2022',
    text: 'FitZone completely changed my approach to fitness. The trainers are amazing.',
  },
  {
    id: 2,
    name: 'Daniel K.',
    role: 'Member since 2021',
    text: 'I have become stronger and healthier since joining FitZone.',
  },
  {
    id: 3,
    name: 'Marta A.',
    role: 'Member since 2023',
    text: 'The environment is friendly and motivating.',
  },
]

export const values = [
  { id: 1, icon: '💪', title: 'Commitment', text: 'We show up for our members every single day.' },
  { id: 2, icon: '❤️', title: 'Respect', text: 'Everyone is welcome, whatever their level.' },
  { id: 3, icon: '🎯', title: 'Results', text: 'Clear goals, honest progress, real change.' },
  { id: 4, icon: '🌱', title: 'Growth', text: 'Stronger bodies and stronger minds.' },
]
