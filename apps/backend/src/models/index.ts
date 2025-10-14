import sequelize from '../config/database';
import User from './User';
import Document from './Document';
import Process from './Process';

// Estabelecer associações
User.hasMany(Document, {
  foreignKey: 'uploadedById',
  as: 'documents',
});

User.hasMany(Process, {
  foreignKey: 'createdById',
  as: 'processes',
});

Document.belongsTo(User, {
  foreignKey: 'uploadedById',
  as: 'uploader',
});

Process.belongsTo(User, {
  foreignKey: 'createdById',
  as: 'creator',
});

// Exportar models e sequelize
export { sequelize, User, Document, Process };

export default {
  sequelize,
  User,
  Document,
  Process,
};
