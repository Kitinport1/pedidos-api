const Order = require('../models/Order');


const transformOrderData = (inputData) => {
    return {
        orderId: inputData.numeroPedido.replace(/-01$/, ''), // Remove -01 do final
        value: inputData.valorTotal,
        creationDate: new Date(inputData.dataCriacao),
        items: inputData.items.map(item => ({
            productId: parseInt(item.idItem),
            quantity: item.quantidadeltem,
            price: item.valorItem
        }))
    };
};


exports.createOrder = async (req, res, next) => {
    try {
        const transformedData = transformOrderData(req.body);
        
        const existingOrder = await Order.findOne({ orderId: transformedData.orderId });
        if (existingOrder) {
            return res.status(409).json({ 
                error: 'Pedido já existe com este orderId' 
            });
        }

        const order = new Order(transformedData);
        await order.save();
        
        res.status(201).json({
            message: 'Pedido criado com sucesso',
            order
        });
    } catch (error) {
        next(error);
    }
};

// Obter pedido por ID
exports.getOrder = async (req, res, next) => {
    try {
        const order = await Order.findOne({ orderId: req.params.orderId });
        
        if (!order) {
            return res.status(404).json({ 
                error: 'Pedido não encontrado' 
            });
        }
        
        res.json(order);
    } catch (error) {
        next(error);
    }
};

exports.listOrders = async (req, res, next) => {
    try {
        const orders = await Order.find().sort({ creationDate: -1 });
        res.json(orders);
    } catch (error) {
        next(error);
    }
};

// Atualizar pedido
exports.updateOrder = async (req, res, next) => {
    try {
        const transformedData = transformOrderData(req.body);
        
        const order = await Order.findOneAndUpdate(
            { orderId: req.params.orderId },
            transformedData,
            { new: true, runValidators: true }
        );
        
        if (!order) {
            return res.status(404).json({ 
                error: 'Pedido não encontrado para atualização' 
            });
        }
        
        res.json({
            message: 'Pedido atualizado com sucesso',
            order
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteOrder = async (req, res, next) => {
    try {
        const order = await Order.findOneAndDelete({ 
            orderId: req.params.orderId 
        });
        
        if (!order) {
            return res.status(404).json({ 
                error: 'Pedido não encontrado para exclusão' 
            });
        }
        
        res.json({
            message: 'Pedido deletado com sucesso',
            orderId: req.params.orderId
        });
    } catch (error) {
        next(error);
    }
};