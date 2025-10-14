import { QueryInterface, DataTypes } from 'sequelize';

module.exports = {
  up: async (queryInterface: QueryInterface) => {
    await queryInterface.createTable('processes', {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      process_id: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
      },
      title: {
        type: DataTypes.STRING(500),
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      sector: {
        type: DataTypes.ENUM('PROGEP', 'PROPLAD', 'Protocolo', 'PROEXAE', 'PPG', 'PROG'),
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM('pending', 'in_progress', 'waiting', 'completed', 'cancelled', 'archived'),
        defaultValue: 'pending',
      },
      priority: {
        type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
        defaultValue: 'medium',
      },
      created_by_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      assigned_to: {
        type: DataTypes.ARRAY(DataTypes.UUID),
        defaultValue: [],
      },
      approvers: {
        type: DataTypes.ARRAY(DataTypes.UUID),
        defaultValue: [],
      },
      reviewers: {
        type: DataTypes.ARRAY(DataTypes.UUID),
        defaultValue: [],
      },
      category: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      subcategory: {
        type: DataTypes.STRING(100),
        allowNull: true,
      },
      tags: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
      },
      due_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      started_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      completed_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      cancelled_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      cancellation_reason: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      estimated_hours: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      actual_hours: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      progress: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        validate: {
          min: 0,
          max: 100,
        },
      },
      history: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: [],
      },
      attachments: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
      },
      linked_processes: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
      },
      custom_fields: {
        type: DataTypes.JSONB,
        allowNull: true,
        defaultValue: {},
      },
      is_public: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_archived: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      last_activity_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      notifications_enabled: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },
      reminder_date: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      ai_recommendations: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        defaultValue: [],
      },
      ai_risk: {
        type: DataTypes.ENUM('low', 'medium', 'high'),
        allowNull: true,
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
    await queryInterface.addIndex('processes', ['process_id'], { unique: true });
    await queryInterface.addIndex('processes', ['sector']);
    await queryInterface.addIndex('processes', ['status']);
    await queryInterface.addIndex('processes', ['priority']);
    await queryInterface.addIndex('processes', ['created_by_id']);
    await queryInterface.addIndex('processes', ['category']);
    await queryInterface.addIndex('processes', ['due_date']);
    await queryInterface.addIndex('processes', ['is_archived']);
    await queryInterface.addIndex('processes', ['created_at']);
  },

  down: async (queryInterface: QueryInterface) => {
    await queryInterface.dropTable('processes');
  },
};
