"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  UserPlus,
  Edit,
  Trash2,
  Search,
  Shield,
} from "lucide-react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Table, Thead, Tbody, Tr, Th, Td } from "@/components/ui/Table";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import studentsData from "@/data/students.json";

interface Student {
  id: string;
  registerNumber: string;
  name: string;
  email: string;
  department: string;
  year: string;
  rfidTag: string;
  helmetId: string;
}

const departments = [
  { value: "Computer Science", label: "Computer Science" },
  { value: "Electronics", label: "Electronics" },
  { value: "Mechanical", label: "Mechanical" },
  { value: "Civil", label: "Civil" },
  { value: "Electrical", label: "Electrical" },
];

const years = [
  { value: "2025", label: "2025" },
  { value: "2026", label: "2026" },
  { value: "2027", label: "2027" },
  { value: "2028", label: "2028" },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [students, setStudents] = useState<Student[]>(studentsData);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [formData, setFormData] = useState({
    registerNumber: "",
    name: "",
    email: "",
    department: "Computer Science",
    year: "2025",
    rfidTag: "",
    helmetId: "",
  });

  useEffect(() => {
    setIsClient(true);
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
    } else {
      const userData = JSON.parse(user);
      if (userData.role !== "admin") {
        router.push("/dashboard");
      }
    }
  }, [router]);

  const filteredStudents = students.filter(
    (student) =>
      student.registerNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddStudent = () => {
    const newStudent = {
      id: String(students.length + 1),
      ...formData,
    };
    setStudents([...students, newStudent]);
    setIsAddModalOpen(false);
    setFormData({
      registerNumber: "",
      name: "",
      email: "",
      department: "Computer Science",
      year: "2025",
      rfidTag: "",
      helmetId: "",
    });
    alert("Student added successfully!");
  };

  const handleEditStudent = () => {
    if (selectedStudent) {
      setStudents(
        students.map((s) =>
          s.id === selectedStudent.id ? { ...s, ...formData } : s
        )
      );
      setIsEditModalOpen(false);
      alert("Student updated successfully!");
    }
  };

  const handleDeleteStudent = () => {
    if (selectedStudent) {
      setStudents(students.filter((s) => s.id !== selectedStudent.id));
      setIsDeleteModalOpen(false);
      alert("Student deleted successfully!");
    }
  };

  const openEditModal = (student: Student) => {
    setSelectedStudent(student);
    setFormData({
      registerNumber: student.registerNumber,
      name: student.name,
      email: student.email,
      department: student.department,
      year: student.year,
      rfidTag: student.rfidTag,
      helmetId: student.helmetId,
    });
    setIsEditModalOpen(true);
  };

  const openDeleteModal = (student: Student) => {
    setSelectedStudent(student);
    setIsDeleteModalOpen(true);
  };

  if (!isClient) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar role="admin" />

      <main className="lg:ml-64 min-h-screen">
        <Header
          title="Admin Dashboard"
          subtitle="Manage students and RFID tags"
          showSearch
          onSearch={setSearchQuery}
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="animate-fadeIn stagger-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Total Students</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{students.length}</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="animate-fadeIn stagger-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Departments</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">
                    {new Set(students.map((s) => s.department)).size}
                  </p>
                </div>
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
              </div>
            </Card>

            <Card className="animate-fadeIn stagger-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text-secondary">Assigned RFID Tags</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">
                    {students.filter((s) => s.rfidTag).length}
                  </p>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
              </div>
            </Card>
          </div>

          {/* Add Student Button */}
          <Card className="mb-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-text-primary">Student Management</h2>
              <Button onClick={() => setIsAddModalOpen(true)}>
                <UserPlus className="w-4 h-4 mr-2" />
                Add Student
              </Button>
            </div>
          </Card>

          {/* Students Table */}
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
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openEditModal(student)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => openDeleteModal(student)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </div>
          </Card>
        </div>
      </main>

      {/* Add Student Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Student"
        size="lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Register Number"
            placeholder="21CSR001"
            value={formData.registerNumber}
            onChange={(e) => setFormData({ ...formData, registerNumber: e.target.value })}
          />
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            placeholder="john.doe@college.edu"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <Select
            label="Department"
            options={departments}
            value={formData.department}
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
          />
          <Select
            label="Year"
            options={years}
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
          />
          <Input
            label="RFID Tag"
            placeholder="RFID001"
            value={formData.rfidTag}
            onChange={(e) => setFormData({ ...formData, rfidTag: e.target.value })}
          />
          <Input
            label="Helmet ID"
            placeholder="HM2021A001"
            value={formData.helmetId}
            onChange={(e) => setFormData({ ...formData, helmetId: e.target.value })}
            className="md:col-span-2"
          />
        </div>
        <div className="flex gap-3 mt-6">
          <Button
            variant="secondary"
            onClick={() => setIsAddModalOpen(false)}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button onClick={handleAddStudent} className="flex-1">
            Add Student
          </Button>
        </div>
      </Modal>

      {/* Edit Student Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Student"
        size="lg"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Register Number"
            placeholder="21CSR001"
            value={formData.registerNumber}
            onChange={(e) => setFormData({ ...formData, registerNumber: e.target.value })}
          />
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Email"
            type="email"
            placeholder="john.doe@college.edu"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <Select
            label="Department"
            options={departments}
            value={formData.department}
            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
          />
          <Select
            label="Year"
            options={years}
            value={formData.year}
            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
          />
          <Input
            label="RFID Tag"
            placeholder="RFID001"
            value={formData.rfidTag}
            onChange={(e) => setFormData({ ...formData, rfidTag: e.target.value })}
          />
          <Input
            label="Helmet ID"
            placeholder="HM2021A001"
            value={formData.helmetId}
            onChange={(e) => setFormData({ ...formData, helmetId: e.target.value })}
            className="md:col-span-2"
          />
        </div>
        <div className="flex gap-3 mt-6">
          <Button
            variant="secondary"
            onClick={() => setIsEditModalOpen(false)}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button onClick={handleEditStudent} className="flex-1">
            Save Changes
          </Button>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Student"
      >
        <p className="text-text-secondary mb-6">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-text-primary">
            {selectedStudent?.name}
          </span>
          ? This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            onClick={() => setIsDeleteModalOpen(false)}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteStudent} className="flex-1">
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
