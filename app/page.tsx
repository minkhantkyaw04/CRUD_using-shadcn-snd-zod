"use client";

import { useEffect, useMemo, useState } from "react";
import { GraduationCap, Plus, Users, UserCheck, UserX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StudentForm } from "@/components/student-form";
import { StudentTable } from "@/components/student-table";
import { DeleteDialog } from "@/components/delete-dialog";
import type { Student, StudentFormValues } from "@/types/student";

const STORAGE_KEY = "student-management-data";

const sampleStudents: Student[] = [
  {
    id: "sample-1", studentId: "STU-001", fullName: "Aung Aung",
    email: "aung@example.com", phone: "09123456789", gender: "Male",
    dateOfBirth: "2004-05-10", address: "Yangon, Myanmar",
    course: "Computer Science", status: "Active",
  },
  {
    id: "sample-2", studentId: "STU-002", fullName: "Su Su",
    email: "susu@example.com", phone: "09987654321", gender: "Female",
    dateOfBirth: "2003-08-21", address: "Mandalay, Myanmar",
    course: "Information Technology", status: "Inactive",
  },
];

export default function HomePage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [ready, setReady] = useState(false);
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [deletingStudent, setDeletingStudent] = useState<Student | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      setStudents(saved ? JSON.parse(saved) as Student[] : sampleStudents);
    } catch {
      setStudents(sampleStudents);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students, ready]);

  const filteredStudents = useMemo(() => {
    const keyword = search.toLowerCase().trim();
    if (!keyword) return students;
    return students.filter((student) =>
      [student.fullName, student.studentId, student.email, student.course]
        .some((value) => value.toLowerCase().includes(keyword))
    );
  }, [students, search]);

  const activeCount = students.filter((student) => student.status === "Active").length;
  const inactiveCount = students.length - activeCount;

  const openCreate = () => {
    setEditingStudent(null);
    setFormOpen(true);
  };

  const openEdit = (student: Student) => {
    setEditingStudent(student);
    setFormOpen(true);
  };

  const saveStudent = (values: StudentFormValues) => {
    if (editingStudent) {
      setStudents((current) => current.map((student) =>
        student.id === editingStudent.id ? { ...values, id: editingStudent.id } : student
      ));
    } else {
      setStudents((current) => [...current, { ...values, id: crypto.randomUUID() }]);
    }
  };

  const confirmDelete = () => {
    if (!deletingStudent) return;
    setStudents((current) => current.filter((student) => student.id !== deletingStudent.id));
    setDeletingStudent(null);
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-3 text-white">
              <GraduationCap className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-600">MANAGEMENT SYSTEM</p>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Student Management</h1>
              <p className="mt-1 text-sm text-slate-500">Manage student records in one place.</p>
            </div>
          </div>
          <Button onClick={openCreate} className="gap-2">
            <Plus className="h-4 w-4" /> Add Student
          </Button>
        </header>

        <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="border-0 shadow-sm">
            <CardContent className="flex items-center justify-between p-5">
              <div><p className="text-sm text-slate-500">Total Students</p><p className="mt-1 text-3xl font-bold">{students.length}</p></div>
              <div className="rounded-lg bg-blue-50 p-3 text-blue-600"><Users className="h-6 w-6" /></div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="flex items-center justify-between p-5">
              <div><p className="text-sm text-slate-500">Active Students</p><p className="mt-1 text-3xl font-bold">{activeCount}</p></div>
              <div className="rounded-lg bg-green-50 p-3 text-green-600"><UserCheck className="h-6 w-6" /></div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-sm">
            <CardContent className="flex items-center justify-between p-5">
              <div><p className="text-sm text-slate-500">Inactive Students</p><p className="mt-1 text-3xl font-bold">{inactiveCount}</p></div>
              <div className="rounded-lg bg-amber-50 p-3 text-amber-600"><UserX className="h-6 w-6" /></div>
            </CardContent>
          </Card>
        </section>

        <StudentTable
          students={filteredStudents}
          search={search}
          onSearchChange={setSearch}
          onEdit={openEdit}
          onDelete={setDeletingStudent}
        />

        <StudentForm
          open={formOpen}
          onOpenChange={setFormOpen}
          student={editingStudent}
          onSave={saveStudent}
        />

        <DeleteDialog
          open={Boolean(deletingStudent)}
          onOpenChange={(open) => { if (!open) setDeletingStudent(null); }}
          studentName={deletingStudent?.fullName ?? ""}
          onConfirm={confirmDelete}
        />

        <p className="mt-6 text-center text-xs text-slate-400">
          Student Management CRUD · Built with Next.js, TypeScript, shadcn/ui and Zod
        </p>
      </div>
    </main>
  );
}
