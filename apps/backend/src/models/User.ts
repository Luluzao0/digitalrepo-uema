import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';
import bcrypt from 'bcryptjs';

// Interface para atributos do User
export interface UserAttributes {
  id: number;
  name: string;
  email: string;
  password: string;
  cpf?: string;
  phone?: string;
  role: 'admin' | 'user' | 'viewer';
  sector: string;
  department?: string;
  position?: string;
  avatar?: string;
  isActive: boolean;
  isEmailVerified: boolean;
  lastLogin?: Date;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  refreshToken?: string;
  preferences?: object;
  createdAt?: Date;
  updatedAt?: Date;
}

// Interface para criação (campos opcionais)
export interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'cpf' | 'phone' | 'department' | 'position' | 'avatar' | 'isActive' | 'isEmailVerified' | 'lastLogin' | 'passwordResetToken' | 'passwordResetExpires' | 'refreshToken' | 'preferences'> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number;
  public name!: string;
  public email!: string;
  public password!: string;
  public cpf?: string;
  public phone?: string;
  public role!: 'admin' | 'user' | 'viewer';
  public sector!: string;
  public department?: string;
  public position?: string;
  public avatar?: string;
  public isActive!: boolean;
  public isEmailVerified!: boolean;
  public lastLogin?: Date;
  public passwordResetToken?: string;
  public passwordResetExpires?: Date;
  public refreshToken?: string;
  public preferences?: object;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Método para comparar senha
  public async comparePassword(candidatePassword: string): Promise<boolean> {
    return bcrypt.compare(candidatePassword, this.password);
  }

  // Método para remover senha do JSON
  public toJSON(): Partial<UserAttributes> {
    const values = { ...this.get() } as any;
    const { password, passwordResetToken, passwordResetExpires, refreshToken, ...rest } = values;
    return rest;
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Nome é obrigatório' },
        len: {
          args: [3, 255],
          msg: 'Nome deve ter entre 3 e 255 caracteres',
        },
      },
    },
    email: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: {
        name: 'email',
        msg: 'Email já cadastrado',
      },
      validate: {
        isEmail: { msg: 'Email inválido' },
        notEmpty: { msg: 'Email é obrigatório' },
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Senha é obrigatória' },
        len: {
          args: [6, 255],
          msg: 'Senha deve ter no mínimo 6 caracteres',
        },
      },
    },
    cpf: {
      type: DataTypes.STRING(14),
      allowNull: true,
      unique: {
        name: 'cpf',
        msg: 'CPF já cadastrado',
      },
      validate: {
        is: {
          args: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
          msg: 'CPF inválido (formato: 000.000.000-00)',
        },
      },
    },
    phone: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    role: {
      type: DataTypes.ENUM('admin', 'user', 'viewer'),
      allowNull: false,
      defaultValue: 'user',
      validate: {
        isIn: {
          args: [['admin', 'user', 'viewer']],
          msg: 'Role deve ser admin, user ou viewer',
        },
      },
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
    department: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    position: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    avatar: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    isEmailVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    lastLogin: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    passwordResetToken: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    passwordResetExpires: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    refreshToken: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    preferences: {
      type: DataTypes.JSONB,
      allowNull: true,
      defaultValue: {},
    },
  },
  {
    sequelize,
    tableName: 'users',
    timestamps: true,
    underscored: true,
    hooks: {
      beforeCreate: async (user: User) => {
        if (user.password) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
      beforeUpdate: async (user: User) => {
        if (user.changed('password')) {
          const salt = await bcrypt.genSalt(10);
          user.password = await bcrypt.hash(user.password, salt);
        }
      },
    },
    indexes: [
      {
        unique: true,
        fields: ['email'],
      },
      {
        fields: ['sector'],
      },
      {
        fields: ['role'],
      },
      {
        fields: ['is_active'],
      },
    ],
  }
);

export default User;
