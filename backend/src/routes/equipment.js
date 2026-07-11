const express = require("express");
const prisma = require("../prisma");

const router = express.Router();


// CADASTRAR EQUIPAMENTO
router.post("/", async (req, res) => {
    try {
        const { name, model, code } = req.body;

        const equipment = await prisma.equipment.create({
            data: {
                name,
                model,
                code,
            },
        });

        res.status(201).json(equipment);

    } catch (error) {

        res.status(500).json({
            error: error.message,
        });

    }
});



// LISTAR EQUIPAMENTOS
router.get("/", async (req, res) => {
    try {

        const equipments = await prisma.equipment.findMany({
            orderBy: {
                id: "desc",
            },
        });


        res.json(equipments);


    } catch (error) {

        res.status(500).json({
            error: error.message,
        });

    }
});




// BUSCAR EQUIPAMENTO POR ID
router.get("/:id", async (req, res) => {
    try {

        const equipment = await prisma.equipment.findUnique({
            where: {
                id: Number(req.params.id),
            },
        });


        if (!equipment) {

            return res.status(404).json({
                message: "Equipamento não encontrado",
            });

        }


        res.json(equipment);


    } catch (error) {

        res.status(500).json({
            error: error.message,
        });

    }
});




// ALTERAR STATUS DO EQUIPAMENTO
router.put("/:id/status", async (req, res) => {

    try {

        const { status } = req.body;


        const equipment = await prisma.equipment.update({

            where: {
                id: Number(req.params.id),
            },

            data: {
                status,
            },

        });


        res.json(equipment);


    } catch (error) {

        res.status(500).json({
            error: error.message,
        });

    }

});



module.exports = router;