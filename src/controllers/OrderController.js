import { Order } from '../models/Order.js'
import { mapOrder } from '../mappers/orderMapper.js'

class OrderController {

    async create(req, res) {
        try {

            const mappedOrder = mapOrder(req.body)

            const order = await Order.create(mappedOrder)

            return res.status(201).json(order)
        } catch (error) {
            return res.status(400).json({
                message: 'Erro ao criar pedido, tente novamente',
                error: error.message
            })
        }
    }
    async list(req, res) {
        try {
            const orders = await Order.find()

            return res.json(orders);
        } catch (error) {
            return res.status(500).json({
                message: 'Erro ao buscar pedido'
            })
        }
    }

    async findByNumber(req, res) {
        try {
            const { numeroPedido } = req.params;

            const order = await Order.findOne({ orderId: numeroPedido });

            if (!order) {
                return res.status(404).json({ message: "Pedido não encontrado" });
            }
            return res.json(order);
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao buscar pedido"
            });
        }
    }

    async update(req, res) {
        try {
            const { numeroPedido } = req.params;

            const mappedOrder = mapOrder(req.body)

            const order = await Order.findOneAndUpdate(
                { orderId: numeroPedido },
                mappedOrder,
                { new: true }
            )

            if (!order) {
                return res.status(404).json({
                    message: "Pedido não encontrado"
                })
            }
            return res.json(order);
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao atualizar pedido",
                error: error.message
            })
        }
    }

    async delete(req, res) {
        const { numeroPedido } = req.params;

        const order = await Order.findOneAndDelete({
            orderId: numeroPedido
        });

        if (!order) {
            return res.status(404).json({
                message: 'Pedido não encontrado'
            })
        }
        return res.json({
            message: "Pedido deletado com sucesso"
        });
    } catch(error) {
        return res.status(500).json({
            message: 'Erro ao deletar pedido',
            error: error.message
        })
    }
}

export default new OrderController();