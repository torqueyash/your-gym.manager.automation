export const gymInfo = {
  name: 'SK Fitness',
  legalName: 'S.K Fitness Gym',
  tagline: 'Improve your body every day',
  address: 'Ashok Nagar, Govandi East, Mumbai – 400 088',
  phone: '9594893636',
  phoneDisplay: '95948 93636',
  instagram: 'https://www.instagram.com/sbhoir419/',
  gender: 'Unisex',
  owner: {
    name: 'Sachin Bhoir Sir',
    role: 'Owner · Certified Fitness Trainer · Yoga Trainer',
    image: '/sachin_sir_image.jpg',
    bio: 'With a passion for fitness and a commitment to transforming lives, Sachin is an IFSA-certified fitness and yoga trainer with additional training from Team Boss Fitness Academy. As the founder of SK Fitness Chembur and a coach at Marishanmu, he helps people build strength, improve fitness, and achieve healthier lifestyles through discipline, consistency, and personalised guidance.',
  },
  hours: [
    { label: 'Morning Session', time: '6:00 AM – 12:00 PM' },
    { label: 'Break', time: '12:00 PM – 3:00 PM' },
    { label: 'Evening Session', time: '3:00 PM – 10:00 PM' },
    { label: 'Sunday', time: 'Closed' },
  ],
  plans: {
    withCardio: [
      { duration: '1 Month', amount: 1500 },
      { duration: '2 Months', amount: 2500 },
      { duration: '3 Months', amount: 3000 },
      { duration: '6 Months', amount: 5000 },
      { duration: '1 Year', amount: 7000 },
    ],
    withoutCardio: [
      { duration: '1 Month', amount: 1200 },
      { duration: '2 Months', amount: 2000 },
      { duration: '3 Months', amount: 2500 },
      { duration: '6 Months', amount: 4000 },
      { duration: '1 Year', amount: 6000 },
    ],
  },
  fitnessOptions: ['Gym', 'CrossFit', 'Cardio'],
  services: ['Strengthening Exercises', 'Get Your Own Trainer'],
  amenities: ['Wheelchair Accessible Entrance and Exit'],
  keyInsights: [
    'Friendly and supportive staff',
    'Certified trainer',
    'Modern equipment and machines',
    'Personal attention by the trainer',
    'Affordable membership fees',
  ],
  rating: '4.5',
  ratingCount: 188,
  reviews: [
    {
      name: 'Yash Yadav',
      text: 'I have been training here for a few months and the experience has been amazing. The facility is super clean, the equipment is top-notch, and the staff is very friendly. The trainers are knowledgeable and always ready to help with form. Highly recommended for both beginners and pros.',
    },
    {
      name: 'Shubham Bhagde',
      text: 'S. K Fitness is excellent! The gym offers great amenities including top-notch equipment, clean and spacious facilities, and a variety of fitness classes. The staff is friendly and knowledgeable, creating a welcoming environment for all members. Overall, a fantastic gym experience!',
    },
    {
      name: 'Vaibhav Bhoir',
      text: 'Best and best of all the gyms in the town. I was with Sachin Bhoir Sir from Mandar Fitness and now it is upgraded as S.K Fitness Gym. Sachin Sir is the best. I have learnt a lot from him and won the competition with his support.',
    },
  ],
  faqs: [
    {
      question: 'Is this gym open till midnight?',
      answer: 'The gym is open for workouts during the morning session from 6:00 AM to 12:00 PM and the evening session from 3:00 PM to 10:00 PM. Sunday is closed.',
    },
    {
      question: 'Will I get a diet plan aligned with my workout?',
      answer: 'Please approach the gym team to confirm whether a nutritionist is currently available to help create a diet plan for you.',
    },
    {
      question: 'What workouts and fitness regimens should I do?',
      answer: 'Your trainer will assess your body structure, fitness, lifestyle, diet, and goals before recommending the workout regimen that suits you best.',
    },
    {
      question: 'What is the right age to join a gym?',
      answer: 'By around 17 or 18, most bodies are strong enough for vigorous workouts, but the right starting point depends on health, agility, experience, and individual guidance. Speak with the trainer before beginning a new routine.',
    },
  ],
} as const;

export const feePlans = [
  { label: 'With Cardio', accent: 'yellow', plans: gymInfo.plans.withCardio },
  { label: 'Without Cardio', accent: 'red', plans: gymInfo.plans.withoutCardio },
] as const;
