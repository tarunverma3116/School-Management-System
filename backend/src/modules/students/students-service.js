const { ApiError, sendAccountVerificationEmail } = require("../../utils");
const {
  findAllStudents,
  findStudentDetail,
  findStudentToSetStatus,
  addOrUpdateStudent,
  findStudentToUpdate,
  deleteStudentById
} = require("./students-repository");
const { findUserById } = require("../../shared/repository");

const checkStudentId = async (id) => {
  const isStudentFound = await findUserById(id);
  if (!isStudentFound) {
    throw new ApiError(404, "Student not found");
  }
};

const getAllStudents = async (payload) => {
  const students = await findAllStudents(payload);
  if (students.length <= 0) {
    throw new ApiError(404, "Students not found");
  }
  return students;
};

const getStudentDetail = async (id) => {
  await checkStudentId(id);

  const student = await findStudentDetail(id);
  if (!student) {
    throw new ApiError(404, "Student not found");
  }
  return student;
};

const addNewStudent = async (payload) => {
  const ADD_STUDENT_AND_EMAIL_SEND_SUCCESS =
    "Student added and verification email sent successfully.";
  const ADD_STUDENT_AND_BUT_EMAIL_SEND_FAIL =
    "Student added, but failed to send verification email.";

  try {
    const result = await addOrUpdateStudent(payload);
    if (!result.status) {
      throw new ApiError(500, result.message);
    }

    try {
      await sendAccountVerificationEmail({
        userId: result.userId,
        userEmail: payload.email,
      });
      return { id: result.userId, message: ADD_STUDENT_AND_EMAIL_SEND_SUCCESS };
    } catch (error) {
      return { id: result.userId, message: ADD_STUDENT_AND_BUT_EMAIL_SEND_FAIL };
    }
  } catch (error) {
    throw new ApiError(500, "Unable to add student");
  }
};

const updateStudent = async (payload) => {
  await checkStudentId(payload.id);

  const result = await findStudentToUpdate(payload);
  if (!result) {
    throw new ApiError(500, "Unable to update student");
  }

  return result;
};

const setStudentStatus = async ({ userId, reviewerId, status }) => {
  await checkStudentId(userId);

  const affectedRow = await findStudentToSetStatus({
    userId,
    reviewerId,
    status,
  });
  if (affectedRow <= 0) {
    throw new ApiError(500, "Unable to update student status");
  }

  return { message: "Student status changed successfully" };
};

const deleteStudent = async (id) => {
    await checkStudentId(id);
  
    const deletedCount = await deleteStudentById(id);
    if (deletedCount <= 0) {
      throw new ApiError(500, "Unable to delete student");
    }
  
    return true;
  };

module.exports = {
  getAllStudents,
  getStudentDetail,
  addNewStudent,
  setStudentStatus,
  updateStudent,
  deleteStudent,
};
 