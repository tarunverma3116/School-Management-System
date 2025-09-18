const asyncHandler = require("express-async-handler");
const {
  getAllStudents,
  addNewStudent,
  getStudentDetail,
  setStudentStatus,
  updateStudent,
} = require("./students-service");

const handleGetAllStudents = asyncHandler(async (req, res) => {
  const payload = req.query; 
  const students = await getAllStudents(payload);
  res.status(200).json({
    success: true,
    count: students.length,
    students,
  });
});

const handleAddStudent = asyncHandler(async (req, res) => {
  const payload = req.body;

  if (!payload || !payload.name || !payload.email) {
    res.status(400);
    throw new Error("Missing required student details (name, email, etc.)");
  }

  const newStudent = await addNewStudent(payload);
  res.status(201).json({
    success: true,
    message: "Student created successfully",
    student: newStudent,
  });
});

const handleUpdateStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const payload = { ...req.body, id };

  if (!id) {
    res.status(400);
    throw new Error("Student ID is required");
  }

  const updated = await updateStudent(payload);

  if (!updated) {
    res.status(404);
    throw new Error("Student not found or update failed");
  }

  res.status(200).json(updated);
});

const handleGetStudentDetail = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    res.status(400);
    throw new Error("Student ID is required");
  }

  const student = await getStudentDetail(id);

  if (!student) {
    res.status(404);
    throw new Error("Student not found");
  }

  res.status(200).json(student);
});

const handleStudentStatus = asyncHandler(async (req, res) => {
  const { userId, reviewerId, status } = req.body;

  if (!userId || typeof status === "undefined") {
    res.status(400);
    throw new Error("User ID and status are required");
  }

  const updated = await setStudentStatus({ userId, reviewerId, status });

  if (!updated) {
    res.status(404);
    throw new Error("Student not found or status update failed");
  }

  res.status(200).json({
    success: true,
    message: "Student status updated successfully",
  });
});

const handleDeleteStudent = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id) {
    res.status(400);
    throw new Error("Student ID is required");
  }

  const deleted = await deleteStudent(id);

  if (!deleted) {
    res.status(404);
    throw new Error("Student not found or delete failed");
  }

  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
  });
});

module.exports = {
  handleGetAllStudents,
  handleGetStudentDetail,
  handleAddStudent,
  handleStudentStatus,
  handleUpdateStudent,
  handleDeleteStudent,
};
 