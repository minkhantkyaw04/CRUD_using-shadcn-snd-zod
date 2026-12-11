export type StudentStatus = "Active" | "Inactive";
export type Gender = "Male" | "Female" | "Other";

export type Student = {
  id: string;
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  gender: Gender;
  dateOfBirth: string;
  address: string;
  course: string;
  status: StudentStatus;
};

export type StudentFormValues = Omit<Student, "id">;
