import { Model, DataTypes, Optional, ForeignKey } from 'sequelize';
import sequelize from '../config/database';
import User from './User';

// Interface para histórico do processo
export interface ProcessHistoryEntry {
  action: string;
  userId: number;
  userName: string;
  timestamp: Date;
  fromStatus?: string;
  toStatus?: string;
  comment?: string;
  metadata?: object;
}

// Interface para atributos do Process
export interface ProcessAttributes {
  id: number;
  processId: string;
  title: string;
  description?: string;
  sector: string;
  status: 'pending' | 'in_progress' | 'waiting' | 'completed' | 'cancelled' | 'archived';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdById: ForeignKey<number>;
  assignedTo: number[];
  approvers: number[];
  reviewers: number[];
  category: string;
  subcategory?: string;
  tags: string[];
  dueDate?: Date;
  startedAt?: Date;
  completedAt?: Date;
  cancelledAt?: Date;
  cancellationReason?: string;
  estimatedHours?: number;
  actualHours?: number;
  progress: number;
  history: ProcessHistoryEntry[];
  attachments: number[];
  linkedProcesses: string[];
  customFields?: object;
  isPublic: boolean;
  isArchived: boolean;
  lastActivityAt?: Date;
  notificationsEnabled: boolean;
  reminderDate?: Date;
  aiRecommendations?: string[];
  aiRisk?: 'low' | 'medium' | 'high';
  createdAt?: Date;
  updatedAt?: Date;
}

// Interface para criação
export interface ProcessCreationAttributes extends Optional<ProcessAttributes, 'id' | 'description' | 'assignedTo' | 'approvers' | 'reviewers' | 'subcategory' | 'tags' | 'dueDate' | 'startedAt' | 'completedAt' | 'cancelledAt' | 'cancellationReason' | 'estimatedHours' | 'actualHours' | 'progress' | 'history' | 'attachments' | 'linkedProcesses' | 'customFields' | 'isPublic' | 'isArchived' | 'lastActivityAt' | 'notificationsEnabled' | 'reminderDate' | 'aiRecommendations' | 'aiRisk'> {}

class Process extends Model<ProcessAttributes, ProcessCreationAttributes> implements ProcessAttributes {
  public id!: number;
  public processId!: string;
  public title!: string;
  public description?: string;
  public sector!: string;
  public status!: 'pending' | 'in_progress' | 'waiting' | 'completed' | 'cancelled' | 'archived';
  public priority!: 'low' | 'medium' | 'high' | 'urgent';
  public createdById!: ForeignKey<number>;
  public assignedTo!: number[];
  public approvers!: number[];
  public reviewers!: number[];
  public category!: string;
  public subcategory?: string;
  public tags!: string[];
  public dueDate?: Date;
  public startedAt?: Date;
  public completedAt?: Date;
  public cancelledAt?: Date;
  public cancellationReason?: string;
  public estimatedHours?: number;
  public actualHours?: number;
  public progress!: number;
  public history!: ProcessHistoryEntry[];
  public attachments!: number[];
  public linkedProcesses!: string[];
  public customFields?: object;
  public isPublic!: boolean;
  public isArchived!: boolean;
  public lastActivityAt?: Date;
  public notificationsEnabled!: boolean;
  public reminderDate?: Date;
  public aiRecommendations?: string[];
  public aiRisk?: 'low' | 'medium' | 'high';

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Process.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    processId: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: {
        name: 'processId',
        msg: 'ID do processo já existe',
      },
      validate: {
        notEmpty: { msg: 'ID do processo é obrigatório' },
      },
    },
    title: {
      type: DataTypes.STRING(500),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Título é obrigatório' },
        len: {
          args: [3, 500],
          msg: 'Título deve ter entre 3 e 500 caracteres',
        },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    sector: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        isIn: {
          args: [['PROGEP', 'PROPLAD', 'Protocolo', 'PROEXAE', 'PPG', 'PROG']],
          msg: 'Setor inválido',
        },
      },
    },
    status: {
      type: DataTypes.ENUM('pending', 'in_progress', 'waiting', 'completed', 'cancelled', 'archived'),
      allowNull: false,
      defaultValue: 'pending',
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
      allowNull: false,
      defaultValue: 'medium',
    },
    createdById: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
    },
    assignedTo: {
      type: DataTypes.ARRAY(DataTypes.INTEGER),
      allowNull: false,
      defaultValue: [],
    },
    approvers: {
      type: DataTypes.ARRAY(DataTypes.INTEGER),
      allowNull: false,
      defaultValue: [],
    },
    reviewers: {
      type: DataTypes.ARRAY(DataTypes.INTEGER),
      allowNull: false,
      defaultValue: [],
    },
    category: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    subcategory: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
      defaultValue: [],
    },
    dueDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    startedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    cancelledAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    cancellationReason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    estimatedHours: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    actualHours: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    progress: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: { args: [0], msg: 'Progresso mínimo é 0%' },
        max: { args: [100], msg: 'Progresso máximo é 100%' },
      },
    },
    history: {
      type: DataTypes.JSONB,
      allowNull: false,
      defaultValue: [],
    },
    attachments: {
      type: DataTypes.ARRAY(DataTypes.INTEGER),
      allowNull: false,
      defaultValue: [],
    },
    linkedProcesses: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
      defaultValue: [],
    },
    customFields: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    isArchived: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    lastActivityAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    notificationsEnabled: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    reminderDate: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    aiRecommendations: {
      type: DataTypes.ARRAY(DataTypes.TEXT),
      allowNull: true,
      defaultValue: [],
    },
    aiRisk: {
      type: DataTypes.ENUM('low', 'medium', 'high'),
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'processes',
    timestamps: true,
    underscored: true,
    hooks: {
      beforeCreate: (process: Process) => {
        process.lastActivityAt = new Date();
        process.history = [{
          action: 'created',
          userId: process.createdById,
          userName: 'System',
          timestamp: new Date(),
          toStatus: process.status,
        }];
      },
      beforeUpdate: (process: Process) => {
        process.lastActivityAt = new Date();
      },
    },
    indexes: [
      {
        unique: true,
        fields: ['process_id'],
      },
      {
        fields: ['sector'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['priority'],
      },
      {
        fields: ['created_by_id'],
      },
      {
        fields: ['category'],
      },
      {
        fields: ['due_date'],
      },
      {
        fields: ['is_archived'],
      },
      {
        fields: ['created_at'],
      },
      {
        type: 'FULLTEXT',
        fields: ['title', 'description'],
      },
    ],
  }
);

// Associações
Process.belongsTo(User, {
  foreignKey: 'createdById',
  as: 'creator',
});

export default Process;
