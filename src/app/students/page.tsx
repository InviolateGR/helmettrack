"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  Shield,
  Calendar,
  TrendingUp,
  ArrowLeft,
} from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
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

export default function StudentsPage() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [students, setStudents] = useState<Student[]>(studentsData);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsClient(true);
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
    }
  }, [router]);

  const filteredStudents = students.filter(
    (student) =>
      student.registerNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isClient) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="faculty" />

      <main className="lg:ml-64 min-h-screen">
        <Header
          title="Students"
          subtitle="View all registered students"
          showSearch
          onSearch={setSearchQuery}
        />

        <div className="p-6">
          <Card className="animate-fadeIn">
            <div className="overflow-x-auto">
              <Table>
                <Thead>
                  <Tr>
                    <Th>Register No.</Th>
                    <Th>Name</Th>
                    <Th>Department</Th>
                    <Th>Year</Th>
                    <Th>RFID Tag</Th>
                    <Th>Helmet ID</Th>
                    <Th>Actions</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {filteredStudents.map((student) => (
                    <Tr key={student.id}>
                      <Td className="font-medium">{student.registerNumber}</Td>
                      <Td>{student.name}</Td>
                      <Td>{student.department}</Td>
                      <Td>{student.year}</Td>
                      <Td>
                        <Badge variant={student.rfidTag ? "success" : "warning"}>
                          {student.rfidTag || "Not Assigned"}
                        </Badge>
                      </Td>
                      <Td>{student.helmetId || "N/A"}</Td>
                      <Td>
                        <Link href={`/student/${student.id}`}>
                          <Button variant="outline" size="sm">
                            View Profile
                          </Button>
                        </Link>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
