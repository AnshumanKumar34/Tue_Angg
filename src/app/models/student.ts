export interface Student {
  id?: number;
  rollNumber: number;
  name: string;
  email: string;
  phone: string;
  password?: string;
  course: string;
  department: string;
  role: string;
}

export enum Course {
  BTECH = 'BTECH',
  MTECH = 'MTECH', 
  PHD = 'PHD',
  DIPLOMA = 'DIPLOMA'
}

export enum Department {
  CSE = 'CSE',
  ECE = 'ECE',
  MECH = 'MECH',
  CIVIL = 'CIVIL',
  OTHER = 'OTHER'
}