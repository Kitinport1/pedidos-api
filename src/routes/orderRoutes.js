const express = require('express');
const router = express.Router();
const {
    createOrder,
    getOrder,
    listOrders,
    updateOrder,
    deleteOrder
} = require('../controllers/orderController');


router.post('/', createOrder);


router.get('/:orderId', getOrder);


router.get('/', listOrders);


router.put('/:orderId', updateOrder);


router.delete('/:orderId', deleteOrder);

module.exports = router;