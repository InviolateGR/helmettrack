"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Shield,
  Calendar,
  TrendingUp,
  ArrowLeft,
  MapPin,
} from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { AttendanceChart } from "@/components/charts/AttendanceChart";
import studentsData from "@/data/students.json";
import attendanceData from "@/data/attendance.json";

interface Student {
  id: string;
  registerNumber: string;
  name: string;
  email: string;
  department: string;
  year: string;
  rfidTag: string;
  helmetId: string;
  phone: string;
}

interface Attendance {
  id: string;
  studentId: string;
  date: string;
  status: string;
  entryTime: string | null;
  helmetDetected: boolean;
  rfidTag: string;
}

export default function StudentProfilePage() {
  const router = useRouter();
  const params = useParams();
  const [isClient, setIsClient] = useState(false);
  const [student, setStudent] = useState<Student | null>(null);
  const [attendance, setAttendance] = useState<Attendance[]>([]);

  useEffect(() => {
    setIsClient(true);
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
    }

    const studentId = params.id as string;
    const foundStudent = studentsData.find((s: any) => s.id === studentId);
    if (foundStudent) {
      setStudent(foundStudent);
      const studentAttendance = attendanceData.filter(
        (a: any) => a.studentId === studentId
      );
      setAttendance(studentAttendance);
    }
  }, [router, params.id]);

  if (!isClient || !student) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-text-secondary">Loading...</p>
        </div>
      </div>
    );
  }

  const presentDays = attendance.filter((a: any) => a.status === "present").length;
  const totalDays = attendance.length || 1;
  const attendancePercentage = Math.round((presentDays / totalDays) * 100);
  const helmetCompliance = Math.round(
    (attendance.filter((a: any) => a.helmetDetected).length / totalDays) * 100
  );

  const chartData = [
    { month: "Jul", present: 18, total: 22 },
    { month: "Aug", present: 20, total: 22 },
    { month: "Sep", present: 19, total: 22 },
    { month: "Oct", present: presentDays, total: totalDays },
  ];

  const recentAttendance = [...attendance]
    .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="faculty" />

      <main className="lg:ml-64 min-h-screen">
        {/* Header */}
        <header className="bg-white border-b border-border px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/students">
              <Button variant="outline" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">
                Student Profile
              </h1>
              <p className="text-sm text-text-secondary">{student.registerNumber}</p>
            </div>
          </div>
        </header>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <Card className="animate-fadeIn">
              <div className="text-center">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-12 h-12 text-primary" />
                </div>
                <h2 className="text-xl font-bold text-text-primary">{student.name}</h2>
                <p className="text-text-secondary">{student.registerNumber}</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <Badge variant="info">{student.department}</Badge>
                  <Badge variant="default">Year {student.year}</Badge>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-text-secondary" />
                  <span className="text-text-primary">{student.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="w-4 h-4 text-text-secondary" />
                  <span className="text-text-primary">{student.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-4 h-4 text-text-secondary" />
                  <span className="text-text-primary">{student.rfidTag}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <MapPin className="w-4 h-4 text-text-secondary" />
                  <span className="text-text-primary">{student.helmetId}</span>
                </div>
              </div>
            </Card>

            {/* Stats & Chart */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="animate-fadeIn stagger-1">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary">Attendance</p>
                      <p className="text-2xl font-bold text-accent mt-1">
                        {attendancePercentage}%
                      </p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-accent" />
                  </div>
                </Card>

                <Card className="animate-fadeIn stagger-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary">Days Present</p>
                      <p className="text-2xl font-bold text-primary mt-1">
                        {presentDays}/{totalDays}
                      </p>
                    </div>
                    <Calendar className="w-8 h-8 text-primary" />
                  </div>
                </Card>

                <Card className="animate-fadeIn stagger-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-text-secondary">Helmet Compliance</p>
                      <p className="text-2xl font-bold text-secondary mt-1">
                        {helmetCompliance}%
                      </p>
                    </div>
                    <Shield className="w-8 h-8 text-secondary" />
                  </div>
                </Card>
              </div>

              {/* Attendance Chart */}
              <Card className="animate-fadeIn">
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Monthly Attendance
                </h3>
                <AttendanceChart data={chartData} />
              </Card>

              {/* Recent Activity */}
              <Card className="animate-fadeIn">
                <h3 className="text-lg font-semibold text-text-primary mb-4">
                  Recent Attendance History
                </h3>
                <div className="overflow-x-auto">
                  <Table>
                    <Thead>
                      <Tr>
                        <Th>Date</Th>
                        <Th>Status</Th>
                        <Th>Entry Time</Th>
                        <Th>Helmet</Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      {recentAttendance.map((record: any) => (
                        <Tr key={record.id}>
                          <Td className="font-medium">{record.date}</Td>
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
                        </Tr>
                      ))}
                    </Tbody>
                  </Table>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
