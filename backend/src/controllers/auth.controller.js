const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const users = [
  {
    id: 1,
    nombre: 'Adrian Rabts',
    email: 'admin@demo.com',
    password: bcrypt.hashSync('123456', 10),
  },
];

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email y contraseña son requeridos' });
  }

  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.status(401).json({ message: 'Credenciales incorrectas' });
  }

  const passwordValida = bcrypt.compareSync(password, user.password);

  if (!passwordValida) {
    return res.status(401).json({ message: 'Credenciales incorrectas' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, nombre: user.nombre },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  return res.status(200).json({
    message: 'Login exitoso',
    token,
    user: { id: user.id, nombre: user.nombre, email: user.email },
  });
};

module.exports = { login };
