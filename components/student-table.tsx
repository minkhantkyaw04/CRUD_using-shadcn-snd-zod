"use client";

import { Pencil, Search, Trash2, Users } from "lucide-react";
import type { Student } from "@/types/student";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

type Props = {
  students: Student[];
  search: string;
  onSearchChange: (value: string) => void;
  onEdit: (student: Student) => void;
  onDelete: (student: Student) => void;
};

export function StudentTable({ students, search, onSearchChange, onEdit, onDelete }: Props) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white">
      <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold text-slate-900">Student List</h2>
          <p className="text-sm text-slate-500">{students.length} student(s) found</p>
        </div>
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search name, ID or email..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Student ID</TableHead>
              <TableHead>Course</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-40 text-center text-slate-500">
                  <Users className="mx-auto mb-2 h-7 w-7 text-slate-300" />
                  No students found. Add a student to get started.
                </TableCell>
              </TableRow>
            ) : students.map((student) => (
              <TableRow key={student.id}>
                <TableCell>
                  <div className="font-medium text-slate-900">{student.fullName}</div>
                  <div className="text-xs text-slate-500">{student.email}</div>
                </TableCell>
                <TableCell className="font-mono text-xs">{student.studentId}</TableCell>
                <TableCell>{student.course}</TableCell>
                <TableCell>{student.phone}</TableCell>
                <TableCell>
                  <Badge variant={student.status === "Active" ? "default" : "secondary"}>
                    {student.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button size="icon" variant="ghost" aria-label="Edit student" onClick={() => onEdit(student)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" aria-label="Delete student" onClick={() => onDelete(student)}>
                      <Trash2 className="h-4 w-4 text-red-600" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
