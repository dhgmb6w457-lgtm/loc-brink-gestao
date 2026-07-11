const express = require("express");
const app = express();

const authRoutes = require("./routes/auth");
const equipmentRoutes = require("./routes/equipment");

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/equipment", equipmentRoutes);


app.get("/", (req, res) => {
    res.send("Loc & Brink API funcionando!");
});


app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});