"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  CheckCircle,
  XCircle,
  Shield,
  Calendar,
  Edit,
} from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import studentsData from "@/data/students.json";
import attendanceData from "@/data/attendance.json";

interface Student {
  id: string;
  registerNumber: string;
  name: string;
  department: string;
  year: string;
  rfidTag: string;
  helmetId: string;
}

interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: "present" | "absent";
  entryTime: string | null;
  helmetDetected: boolean;
  rfidTag: string;
}

export default function FacultyDashboard() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState("2024-10-04");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedAttendance, setSelectedAttendance] = useState<Attendance | null>(null);
  const [editStatus, setEditStatus] = useState<"present" | "absent">("present");

  useEffect(() => {
    setIsClient(true);
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
    }
  }, [router]);

  const students: Student[] = studentsData;
  const attendance: Attendance[] = attendanceData;

  const todayAttendance = attendance.filter((a) => a.date === selectedDate);
  
  const filteredAttendance = todayAttendance.map((record) => {
    const student = students.find((s) => s.id === record.studentId);
    return {
      ...record,
      student,
    };
  }).filter((record) =>
    record.student?.registerNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalStudents = students.length;
  const presentToday = todayAttendance.filter((a) => a.status === "present").length;
  const absentToday = totalStudents - presentToday;
  const helmetCompliance = Math.round(
    (todayAttendance.filter((a) => a.helmetDetected).length / totalStudents) * 100
  ) || 0;

  const handleEdit = (record: any) => {
    setSelectedAttendance(record);
    setEditStatus(record.status);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    alert(`Attendance updated for ${selectedAttendance?.student?.name}: ${editStatus}`);
    setIsEditModalOpen(false);
  };

  if (!isClient) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="faculty" />
      
      <main className="lg:ml-64 min-h-screen">
        <Header
          title="Faculty Dashboard"
          subtitle="Manage and monitor student attendance"
          showSearch
          onSearch={setSearchQuery}
        />

        <div className="p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="animate-fadeIn stagger-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Total Students</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{totalStudents}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="animate-fadeIn stagger-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Today's Present</p>
                  <p className="text-2xl font-bold text-accent mt-1">{presentToday}</p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
              </div>
            </Card>

            <Card className="animate-fadeIn stagger-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Today's Absent</p>
                  <p className="text-2xl font-bold text-error mt-1">{absentToday}</p>
                </div>
                <div className="w-12 h-12 bg-error/10 rounded-lg flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-error" />
                </div>
              </div>
            </Card>

            <Card className="animate-fadeIn stagger-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Helmet Compliance</p>
                  <p className="text-2xl font-bold text-secondary mt-1">{helmetCompliance}%</p>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </Card>
          </div>

          {/* Filters */}
          <Card className="mb-6 animate-fadeIn">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-text-secondary" />
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-auto"
                />
              </div>
              <div className="flex-1" />
              <p className="text-sm text-text-secondary">
                Showing {filteredAttendance.length} of {todayAttendance.length} records
              </p>
            </div>
          </Card>

          {/* Attendance Table */}
          <Card className="animate-fadeIn">
            <div className="overflow-x-auto">
              <Table>
                <Thead>
                  <Tr>
                    <Th>Register No.</Th>
                    <Th>Student Name</Th>
                    <Th>Department</Th>
                    <Th>Status</Th>
                    <Th>Entry Time</Th>
                    <Th>Helmet</Th>
                    <Th>Actions</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {filteredAttendance.map((record) => (
                    <Tr key={record.id}>
                      <Td className="font-medium">
                        {record.student?.registerNumber || "N/A"}
                      </Td>
                      <Td>{record.student?.name || "Unknown"}</Td>
                      <Td>{record.student?.department || "N/A"}</Td>
                      <Td>
                        <Badge
                          variant={record.status === "present" ? "success" : "error"}
                        >
                          {record.status === "present" ? "Present" : "Absent"}
                        </Badge>
                      </Td>
                      <Td>{record.entryTime || "--:--:--"}</Td>
                      <Td>
                        <Badge
                          variant={record.helmetDetected ? "success" : "warning"}
                        >
                          {record.helmetDetected ? "✓ Detected" : "⚠ Missing"}
                        </Badge>
                      </Td>
                      <Td>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(record)}
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </div>
          </Card>
        </div>
      </main>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Attendance"
      >
        <div className="space-y-4">
          <div>
            <p className="text-sm text-text-secondary">Student</p>
            <p className="font-medium">{selectedAttendance?.student?.name}</p>
          </div>
          <div>
            <p className="text-sm text-text-secondary">Register Number</p>
            <p className="font-medium">{selectedAttendance?.student?.registerNumber}</p>
          </div>
          <div>
            <p className="text-sm text-text-secondary mb-2">Status</p>
            <div className="flex gap-3">
              <button
                onClick={() => setEditStatus("present")}
                className={`flex-1 py-2 px-4 rounded-lg border-2 transition-all ${
                  editStatus === "present"
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-text-secondary"
                }`}
              >
                Present
              </button>
              <button
                onClick={() => setEditStatus("absent")}
                className={`flex-1 py-2 px-4 rounded-lg border-2 transition-all ${
                  editStatus === "absent"
                    ? "border-error bg-error/10 text-error"
                    : "border-border text-text-secondary"
                }`}
              >
                Absent
              </button>
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <Button
              variant="secondary"
              onClick={() => setIsEditModalOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button onClick={handleSaveEdit} className="flex-1">
              Save Changes
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
