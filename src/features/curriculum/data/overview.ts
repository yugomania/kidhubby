export interface PathwayOverview {
  id: 'NG' | 'GB'
  name: string
  country: string
  countryName: string
  flag: string
  title: string
  subtitle: string
  frameworkSource: string
  levels: {
    name: string
    code: string
    ageRange: string
    description: string
    keySubjects: string[]
  }[]
}

export const CURRICULUM_PATHWAYS: PathwayOverview[] = [
  {
    id: 'NG',
    name: 'Nigerian Basic Education',
    country: 'Nigeria',
    countryName: 'Nigeria',
    flag: '🇳🇬',
    title: 'Nigerian Basic Education',
    subtitle: 'Aligned with official NERDC curriculum guidelines',
    frameworkSource: 'NERDC (Nigerian Educational Research and Development Council)',

    levels: [
      {
        name: 'Kindergarten / Pre-Primary',
        code: 'KG',
        ageRange: 'Ages 3 – 5',
        description: 'Foundation literacy, early numeracy, social habits, and creative arts.',
        keySubjects: ['English Studies', 'Mathematics', 'Social Habits', 'Creative Arts', 'Basic Science']
      },
      {
        name: 'Primary 1',
        code: 'P1',
        ageRange: 'Ages 5 – 6',
        description: 'Core reading skills, simple addition & subtraction, and health education.',
        keySubjects: ['English Studies', 'Mathematics', 'Basic Science', 'Physical & Health Ed', 'Social Studies']
      },
      {
        name: 'Primary 2',
        code: 'P2',
        ageRange: 'Ages 6 – 7',
        description: 'Expanding vocabulary, two-digit math, and environmental awareness.',
        keySubjects: ['English Studies', 'Mathematics', 'Basic Science', 'Cultural Arts', 'Civic Education']
      },
      {
        name: 'Primary 3',
        code: 'P3',
        ageRange: 'Ages 7 – 8',
        description: 'Reading comprehension, multiplication concepts, and basic science projects.',
        keySubjects: ['English Studies', 'Mathematics', 'Basic Science & Tech', 'Social Studies', 'PHE']
      },
      {
        name: 'Primary 4',
        code: 'P4',
        ageRange: 'Ages 8 – 9',
        description: 'Advanced problem solving, grammar, basic digital literacy, and history.',
        keySubjects: ['English Studies', 'Mathematics', 'Basic Digital Literacy', 'Pre-Vocational', 'History']
      },
      {
        name: 'Primary 5',
        code: 'P5',
        ageRange: 'Ages 9 – 10',
        description: 'Preparation for upper basic education, critical thinking, and science concepts.',
        keySubjects: ['English Studies', 'Mathematics', 'Basic Tech', 'Social & Civic Studies', 'CCA']
      }
    ]
  },
  {
    id: 'GB',
    name: 'UK National Curriculum',
    country: 'United Kingdom',
    countryName: 'United Kingdom',
    flag: '🇬🇧',
    title: 'UK National Curriculum',
    subtitle: 'Based on official EYFS & England Key Stages 1 & 2 frameworks',
    frameworkSource: 'Department for Education (DfE) National Curriculum Framework',

    levels: [
      {
        name: 'EYFS (Early Years Foundation Stage)',
        code: 'EYFS',
        ageRange: 'Ages 3 – 5',
        description: 'Communication, language, physical development, and expressive arts.',
        keySubjects: ['Literacy', 'Mathematics', 'Understanding the World', 'Expressive Arts']
      },
      {
        name: 'Year 1',
        code: 'Y1',
        ageRange: 'Ages 5 – 6',
        description: 'Phonics screening prep, number bonds to 20, and scientific observation.',
        keySubjects: ['English (Phonics)', 'Mathematics', 'Science', 'Computing', 'History']
      },
      {
        name: 'Year 2',
        code: 'Y2',
        ageRange: 'Ages 6 – 7',
        description: 'Key Stage 1 mastery, place value, fractions, and geography.',
        keySubjects: ['English', 'Mathematics', 'Science', 'Geography', 'Art & Design']
      },
      {
        name: 'Year 3',
        code: 'Y3',
        ageRange: 'Ages 7 – 8',
        description: 'Transition to Key Stage 2, times tables, scientific investigation.',
        keySubjects: ['English', 'Mathematics', 'Science', 'Computing', 'History']
      },
      {
        name: 'Year 4',
        code: 'Y4',
        ageRange: 'Ages 8 – 9',
        description: 'Fluency in times tables, reading comprehension, and physical systems.',
        keySubjects: ['English', 'Mathematics', 'Science', 'Geography', 'Design & Tech']
      },
      {
        name: 'Year 5',
        code: 'Y5',
        ageRange: 'Ages 9 – 10',
        description: 'Decimals, percentages, advanced grammar, and scientific inquiry.',
        keySubjects: ['English', 'Mathematics', 'Science', 'Computing', 'Languages']
      }
    ]
  }
]
