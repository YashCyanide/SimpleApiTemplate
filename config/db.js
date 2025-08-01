const {Sequelize} = require('sequelize');

const sequelize = new Sequelize("portfolio","root","n3u3da!",{host: 'localhost',
  dialect: 'mysql',})

module.exports = sequelize;
// This code sets up a connection to a MySQL database named "portfolio" using Sequelize ORM