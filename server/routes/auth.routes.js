const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const Student = require('../models/student.model');

router.post('/login', async (req, res) => {
  const { email, senha } = req.body;
  try {
    const user = await Student.findOne({ where: { email } });
    if (!user) {
      return res.status(400).json({ success: false, error: 'Usuário não encontrado.' });
    }
    const validPassword = await bcrypt.compare(senha, user.senha);
    if (!validPassword) {
      return res.status(400).json({ success: false, error: 'Senha inválida.' });
    }
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ success: true, token });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Erro no login.' });
  }
});

module.exports = router;
