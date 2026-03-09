import { Router } from "express";
import OrderController from '../controllers/OrderController.js'
import { authMiddleware } from "../middlewares/auth.js";

export const router = new Router()

router.post('/order', authMiddleware, OrderController.create)

router.get('/order/list', authMiddleware, OrderController.list)

router.get("/order/:numeroPedido", authMiddleware, OrderController.findByNumber)

router.put("/order/:numeroPedido", authMiddleware, OrderController.update)

router.delete("/order/:numeroPedido", authMiddleware, OrderController.delete)

