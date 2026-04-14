import { Sequelize } from 'sequelize';
import 'dotenv/config';

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.DB_FILE || './database.sqlite',
  logging: false
});

export default sequelize;