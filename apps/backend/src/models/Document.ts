import { Model, DataTypes, Optional, ForeignKey } from 'sequelize';
import sequelize from '../config/database';
import User from './User';

// Interface para atributos do Document
export interface DocumentAttributes {
  id: number;
  title: string;
  description?: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  fileExtension: string;
  sector: string;
  category: string;
  tags: string[];
  uploadedById: ForeignKey<number>;
  isPublic: boolean;
  isArchived: boolean;
  version: number;
  versionHistory?: object[];
  downloadCount: number;
  viewCount: number;
  metadata?: object;
  expiresAt?: Date;
  approvedBy?: number;
  approvedAt?: Date;
  rejectedBy?: number;
  rejectedAt?: Date;
  rejectionReason?: string;
  status: 'pending' | 'approved' | 'rejected' | 'archived';
  checksum?: string;
  thumbnail?: string;
  ocrText?: string;
  aiSummary?: string;
  aiTags?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}

// Interface para criação
export interface DocumentCreationAttributes extends Optional<DocumentAttributes, 'id' | 'description' | 'isPublic' | 'isArchived' | 'version' | 'versionHistory' | 'downloadCount' | 'viewCount' | 'metadata' | 'expiresAt' | 'approvedBy' | 'approvedAt' | 'rejectedBy' | 'rejectedAt' | 'rejectionReason' | 'status' | 'checksum' | 'thumbnail' | 'ocrText' | 'aiSummary' | 'aiTags'> {}

class Document extends Model<DocumentAttributes, DocumentCreationAttributes> implements DocumentAttributes {
  public id!: number;
  public title!: string;
  public description?: string;
  public fileUrl!: string;
  public fileName!: string;
  public fileSize!: number;
  public mimeType!: string;
  public fileExtension!: string;
  public sector!: string;
  public category!: string;
  public tags!: string[];
  public uploadedById!: ForeignKey<number>;
  public isPublic!: boolean;
  public isArchived!: boolean;
  public version!: number;
  public versionHistory?: object[];
  public downloadCount!: number;
  public viewCount!: number;
  public metadata?: object;
  public expiresAt?: Date;
  public approvedBy?: number;
  public approvedAt?: Date;
  public rejectedBy?: number;
  public rejectedAt?: Date;
  public rejectionReason?: string;
  public status!: 'pending' | 'approved' | 'rejected' | 'archived';
  public checksum?: string;
  public thumbnail?: string;
  public ocrText?: string;
  public aiSummary?: string;
  public aiTags?: string[];

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Document.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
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
    fileUrl: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: { msg: 'URL do arquivo é obrigatória' },
      },
    },
    fileName: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    fileSize: {
      type: DataTypes.BIGINT,
      allowNull: false,
      validate: {
        min: { args: [0], msg: 'Tamanho do arquivo inválido' },
      },
    },
    mimeType: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    fileExtension: {
      type: DataTypes.STRING(50),
      allowNull: false,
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
    category: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
      defaultValue: [],
    },
    uploadedById: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
      onUpdate: 'CASCADE',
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
    version: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    versionHistory: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: [],
    },
    downloadCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    viewCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    approvedBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    approvedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    rejectedBy: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    rejectedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    rejectionReason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected', 'archived'),
      allowNull: false,
      defaultValue: 'pending',
    },
    checksum: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    thumbnail: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ocrText: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    aiSummary: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    aiTags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: true,
      defaultValue: [],
    },
  },
  {
    sequelize,
    tableName: 'documents',
    timestamps: true,
    underscored: true,
    indexes: [
      {
        fields: ['sector'],
      },
      {
        fields: ['category'],
      },
      {
        fields: ['uploaded_by_id'],
      },
      {
        fields: ['status'],
      },
      {
        fields: ['is_public'],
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
Document.belongsTo(User, {
  foreignKey: 'uploadedById',
  as: 'uploader',
});

export default Document;
