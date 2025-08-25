const express = require("express");
const cors = require("cors");

const bodyParser = require("body-parser");

const {Pool} = require("pg")

const app = express();
app.use(express.json());

const PORT = 3001;

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "orden_bd",
    password: "1020",
    port: 5432
});

app.use(cors())


app.post("/ordenes", async (request, response) => {
    try{

        console.log(request.body)

        const {
            cliente,
            equipo,
            fecha_ultimo_mantenimiento,
            tipo_atencion,
            prioridad,
            observaciones
        } = request.body;

        const query = `
            INSERT INTO Orden 
                (cliente, equipo, fecha_ultimo_mantenimiento, tipo_atencion,
                prioridad, observaciones)
            VALUES  ($1, $2, $3, $4, $5, $6)
        `;

        const values = [
            cliente,
            equipo,
            fecha_ultimo_mantenimiento,
            tipo_atencion,
            prioridad,
            observaciones
        ]

        const result = await pool.query(query,values);

        response.status(204).json({success: true})

    }catch(error){
        console.error(error)
        response.status(500).json({error: error.message})
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corrien en el puerto ${PORT}`)
})
