const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

// Middlewares
app.use(cors()); // permitir solicitudes desde el cliente (localhost:3000)
app.use(express.json());

// Ruta: obtener todos los empleados
app.get('/empleados', (req, res) => {
    const sql = 'SELECT * FROM empleados';

    db.query(sql, (err, results) => {
        if (err) {
            return res
                .status(500)
                .json({ error: 'Error al obtener los datos de empleados' });
        }

        return res.json(results);
    });
});

// Ruta: crear un empleado
app.post('/empleados', (req, res) => {
    const { nombre, edad, pais, cargo, anios } = req.body;

    const sql =
        'INSERT INTO empleados (nombre, edad, pais, cargo, anios) VALUES (?, ?, ?, ?, ?)';

    db.query(sql, [nombre, edad, pais, cargo, anios], (err, result) => {
        if (err) {
            return res
                .status(500)
                .json({ error: 'Error al guardar los datos de empleados' });
        }

        return res.json({
            message: 'Empleado guardado correctamente',
            id: result.insertId,
            nombre,
            edad,
            pais,
            cargo,
            anios,
        });
    });
});

// Ruta: actualizar empleado existente
app.put('/empleados/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, edad, pais, cargo, anios } = req.body;

    const sql =
        'UPDATE empleados SET nombre = ?, edad = ?, pais = ?, cargo = ?, anios = ? WHERE id = ?';

    db.query(sql, [nombre, edad, pais, cargo, anios, id], (err) => {
        if (err) {
            return res
                .status(500)
                .json({ error: 'Error al actualizar el empleado' });
        }

        return res.json({ message: 'Empleado actualizado correctamente' });
    });
});

// Ruta: eliminar empleado existente
app.delete('/empleados/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM empleados WHERE id = ?';

    db.query(sql, [id], (err) => {
        if (err) {
            return res
                .status(500)
                .json({ error: 'Error al eliminar el empleado' });
        }

        return res.json({ message: 'Empleado eliminado correctamente' });
    });
});

app.listen(3001, () => {
    console.log('Servidor del backend corriendo en el puerto 3001');
});


