const errorHandler = (error, req, res, next) => {
  console.error('Error capturado:', error);

  // Error de validación de datos
  if (error.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: error.details
    });
  }

  // Error de base de datos
  if (error.code) {
    switch (error.code) {
      case '23505': // Unique violation
        return res.status(409).json({
          success: false,
          message: 'El registro ya existe'
        });
      case '23503': // Foreign key violation
        return res.status(400).json({
          success: false,
          message: 'Referencia inválida a otro registro'
        });
      case '23502': // Not null violation
        return res.status(400).json({
          success: false,
          message: 'Campos requeridos faltantes'
        });
      default:
        return res.status(500).json({
          success: false,
          message: 'Error de base de datos'
        });
    }
  }

  // Error por defecto
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'development' ? error.message : 'Error interno del servidor'
  });
};

module.exports = errorHandler;