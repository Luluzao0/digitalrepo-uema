import { QueryInterface, DataTypes } from 'sequelize';

module.exports = {
  up: async (queryInterface: QueryInterface) => {
    await queryInterface.createTable('documents', {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      file_url: {
        type: DataTypes.STRING(1000),
        allowNull: false,
      },
      file_name: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      file_size: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      mime_type: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      file_extension: {
        type: DataTypes.STRING(20),
        allowNull: false,
      },
      sector: {
        type: DataTypes.ENUM('PROGEP', 'PROPLAD', 'Protocolo', 'PROEXAE', 'PPG', 'PROG'),
        allowNull: false,
      },
      category: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      tags: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
      },
      uploaded_by_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      is_public: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_archived: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      version: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      version_history: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: [],
      },
      download_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      view_count: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      metadata: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {},
      },
      expires_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      approved_by: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'SET NULL',
      },
      approved_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      rejected_by: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'SET NULL',
      },
      rejected_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      rejection_reason: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected', 'archived'),
        defaultValue: 'pending',
      },
      checksum: {
        type: DataTypes.STRING(64),
        allowNull: true,
      },
      thumbnail: {
        type: DataTypes.STRING(1000),
        allowNull: true,
      },
      ocr_text: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ai_summary: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ai_tags: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
      },
    });

    // Criar índices
    await queryInterface.addIndex('documents', ['sector']);
    await queryInterface.addIndex('documents', ['category']);
    await queryInterface.addIndex('documents', ['uploaded_by_id']);
    await queryInterface.addIndex('documents', ['status']);
    await queryInterface.addIndex('documents', ['is_public']);
    await queryInterface.addIndex('documents', ['is_archived']);
    await queryInterface.addIndex('documents', ['created_at']);
  },

  down: async (queryInterface: QueryInterface) => {
    await queryInterface.dropTable('documents');
  },
};
