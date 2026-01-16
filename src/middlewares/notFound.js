export const notFound = (req, res, next) => {
  res.status(404).json({
    message: `Ruta ${req.originalUrl} no encontrada`
  });
};
