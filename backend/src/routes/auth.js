const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const prisma = require("../prisma");

const router = express.Router();


// CADASTRO DE FUNCIONÁRIO
router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;


        const existingUser = await prisma.user.findUnique({
            where: {
                email,
            },
        });


        if (existingUser) {
            return res.status(400).json({
                message: "Usuário já cadastrado",
            });
        }


        const hashedPassword = await bcrypt.hash(password, 10);


        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: "FUNCIONARIO",
            },
        });


        res.status(201).json({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
        });


    } catch (error) {

        res.status(500).json({
            error: error.message,
        });

    }
});



// LOGIN
router.post("/login", async (req, res) => {
    try {

        const { email, password } = req.body;


        const user = await prisma.user.findUnique({
            where: {
                email,
            },
        });


        if (!user) {
            return res.status(404).json({
                message: "Usuário não encontrado",
            });
        }



        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );



        if (!passwordMatch) {
            return res.status(401).json({
                message: "Senha incorreta",
            });
        }



        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "8h",
            }
        );



        res.json({

            message: "Login realizado com sucesso",

            token,

            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },

        });



    } catch (error) {

        res.status(500).json({
            error: error.message,
        });

    }
});



module.exports = router;