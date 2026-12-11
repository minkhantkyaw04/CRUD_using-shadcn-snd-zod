"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { studentSchema } from "@/lib/schema";
import type { Student, StudentFormValues } from "@/types/student";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student: Student | null;
  onSave: (values: StudentFormValues) => void;
};

const emptyValues: StudentFormValues = {
  studentId: "",
  fullName: "",
  email: "",
  phone: "",
  gender: "Male",
  dateOfBirth: "",
  address: "",
  course: "",
  status: "Active",
};

export function StudentForm({ open, onOpenChange, student, onSave }: Props) {
  const {
    register, handleSubmit, control, reset, formState: { errors, isSubmitting },
  } = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (open) {
      if (student) {
        const { id, ...values } = student;
        reset(values);
      } else {
        reset(emptyValues);
      }
    }
  }, [open, student, reset]);

  const submit = (values: StudentFormValues) => {
    onSave(values);
    onOpenChange(false);
    reset(emptyValues);
  };

  const fieldClass = "mt-1";
  const errorClass = "mt-1 block text-xs text-red-600";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{student ? "Edit Student" : "Add New Student"}</DialogTitle>
          <DialogDescription>
            Enter the student information below. Fields marked as required must be completed.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="studentId">Student ID *</Label>
              <Input id="studentId" placeholder="e.g. STU-001" className={fieldClass} {...register("studentId")} />
              {errors.studentId && <span className={errorClass}>{errors.studentId.message}</span>}
            </div>
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input id="fullName" placeholder="Enter full name" className={fieldClass} {...register("fullName")} />
              {errors.fullName && <span className={errorClass}>{errors.fullName.message}</span>}
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input id="email" type="email" placeholder="student@example.com" className={fieldClass} {...register("email")} />
              {errors.email && <span className={errorClass}>{errors.email.message}</span>}
            </div>
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input id="phone" placeholder="09xxxxxxxxx" className={fieldClass} {...register("phone")} />
              {errors.phone && <span className={errorClass}>{errors.phone.message}</span>}
            </div>
            <div>
              <Label>Gender *</Label>
              <Controller name="gender" control={control} render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className={fieldClass}><SelectValue placeholder="Select gender" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Male">Male</SelectItem>
                    <SelectItem value="Female">Female</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              )} />
              {errors.gender && <span className={errorClass}>{errors.gender.message}</span>}
            </div>
            <div>
              <Label htmlFor="dateOfBirth">Date of Birth *</Label>
              <Input id="dateOfBirth" type="date" className={fieldClass} {...register("dateOfBirth")} />
              {errors.dateOfBirth && <span className={errorClass}>{errors.dateOfBirth.message}</span>}
            </div>
            <div>
              <Label>Course *</Label>
              <Controller name="course" control={control} render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className={fieldClass}><SelectValue placeholder="Select course" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Computer Science">Computer Science</SelectItem>
                    <SelectItem value="Information Technology">Information Technology</SelectItem>
                    <SelectItem value="Business Management">Business Management</SelectItem>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                  </SelectContent>
                </Select>
              )} />
              {errors.course && <span className={errorClass}>{errors.course.message}</span>}
            </div>
            <div>
              <Label>Status *</Label>
              <Controller name="status" control={control} render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className={fieldClass}><SelectValue placeholder="Select status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              )} />
              {errors.status && <span className={errorClass}>{errors.status.message}</span>}
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="address">Address *</Label>
              <Input id="address" placeholder="Enter address" className={fieldClass} {...register("address")} />
              {errors.address && <span className={errorClass}>{errors.address.message}</span>}
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {student ? "Save Changes" : "Create Student"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
