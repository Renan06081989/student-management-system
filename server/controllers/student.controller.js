const StudentService = require('../services/student.service');

class StudentController {
  static async createStudent(req, res) {
    try {
      const { name, email, ra, cpf, senha } = req.body;
      if (!name || !email || !ra || !cpf || !senha) {
        return res.status(400).json({ success: false, error: 'All fields are required' });
      }
      const result = await StudentService.createStudent({ name, email, ra, cpf, senha });
      
      if (!result.success) {
        return res.status(400).json(result);
      }

      return res.status(201).json(result);
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getAllStudents(req, res) {
    try {
      const result = await StudentService.getAllStudents();
      
      if (!result.success) {
        return res.status(400).json(result);
      }

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  }

  static async getStudent(req, res) {
    try {
      const { id } = req.params;
      const result = await StudentService.getStudentById(id);
      
      if (!result.success) {
        return res.status(404).json(result);
      }

      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  }

  static async updateStudent(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      if (updateData.ra || updateData.cpf) {
        return res.status(400).json({ success: false, error: 'RA and CPF cannot be updated.' });
      }
      const result = await StudentService.updateStudent(id, updateData);
      if (!result.success) {
        return res.status(400).json(result);
      }
      return res.status(200).json({ success: true, data: result.data, message: 'Student updated successfully.' });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  }

  static async deleteStudent(req, res) {
    try {
      const { id } = req.params;
      const result = await StudentService.deleteStudent(id);
      if (!result.success) {
        return res.status(400).json(result);
      }
      return res.status(200).json({ success: true, message: 'Student deleted successfully.' });
    } catch (error) {
      return res.status(500).json({ success: false, error: error.message });
    }
  }
}

module.exports = StudentController;