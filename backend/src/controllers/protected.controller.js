const getDashboard = (req, res) => {
  return res.status(200).json({
    message: `Bienvenido ${req.user.nombre}, acceso autorizado`,
    user: req.user,
    data: {
      totalVentas: 15420,
      totalClientes: 348,
      totalProductos: 92,
      ventasHoy: 1230,
    },
  });
};

module.exports = { getDashboard };
