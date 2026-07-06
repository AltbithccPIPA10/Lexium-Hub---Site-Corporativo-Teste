export interface Student {
  id: string;
  name: string;
  classId: string;
  school: string;
  birthDate?: string;
  gender?: string;
  className?: string;
}

export interface ClassGroup {
  id: string;
  name: string;
  schoolName: string;
}

export interface Assessment {
  id: string;
  studentId: string;
  appId: 'neurodivergent' | 'reading' | 'math' | 'bilingual';
  date: string;
  score: number; // e.g., Words Correct Per Minute, correct actions percentage, etc.
  scoreLabel: string; // e.g., "78 WCPM", "95% Indicativo", "42 OPM"
  status: 'Iniciante' | 'Intermediário' | 'Avançado' | 'Alerta' | 'Normal';
  details: any; // rich object depending on assessment
  aiInsight?: string;
}

export interface Application {
  id: 'neurodivergent' | 'reading' | 'math' | 'bilingual';
  name: string;
  icon: string;
  description: string;
  color: string;
  bgColor: string;
  link?: string;
}
