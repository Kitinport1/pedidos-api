const errorHandler = (err, req, res, next) => {
    console.error('Erro:', err);

    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map(val => val.message);
        return res.status(400).json({
            error: 'Erro de validação',
            details: messages
        });
    }

    if (err.code === 11000) {
        return res.status(409).json({
            error: 'Dados duplicados',
            message: 'Já existe um registro com este identificador'
        });
    }

    res.status(err.status || 500).json({
        error: err.message || 'Erro interno do servidor'
    });
};

module.exports = errorHandler;