const Student = require('../models/student.model');

class StudentService {
  static async createStudent(studentData) {
    try {
      const bcrypt = require('bcrypt');
      if (studentData.senha) {
        const salt = await bcrypt.genSalt(10);
        studentData.senha = await bcrypt.hash(studentData.senha, salt);
      }
      const student = await Student.create(studentData);
      return { success: true, data: student };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getAllStudents() {
    try {
      const students = await Student.findAll();
      return { success: true, data: students };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async getStudentById(id) {
    try {
      const student = await Student.findByPk(id);
      if (!student) {
        return { success: false, error: 'Student not found' };
      }
      return { success: true, data: student };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async updateStudent(id, updateData) {
    try {
      const student = await Student.findByPk(id);
      if (!student) {
        return { success: false, error: 'Student not found' };
      }
      await student.update(updateData);
      return { success: true, data: student };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  static async deleteStudent(id) {
    try {
      const student = await Student.findByPk(id);
      if (!student) {
        return { success: false, error: 'Student not found' };
      }
      await student.destroy();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }
}

module.exports = StudentService;