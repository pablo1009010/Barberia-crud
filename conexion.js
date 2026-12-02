const { Sequelize } = require("sequelize");

const citaModelo = require("./models/cita");

const conexion = new Sequelize(
  "Barberia",
  "3K9BdyoHn7hHtLk.root",
  "yeQFw2G1Syc2npnL",
  {
    host: "gateway01.us-east-1.prod.aws.tidbcloud.com",
    port: 4000,
    dialect: "mysql",
    dialectOptions: {
      ssl: {
        minVersion: "TLSv1.2",
        rejectUnauthorized: true,
      },
    },
  },
);

const Cita = citaModelo(conexion);

conexion
  .authenticate()
  .then(() => {
    console.log("Conexion exitosa a MySQL");
  })
  .catch((error) => {
    console.error("Error al conectar:", error);
  });

module.exports = { conexion, Cita };
