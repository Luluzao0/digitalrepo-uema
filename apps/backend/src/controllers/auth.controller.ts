import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import { AppError } from '../middleware/errorHandler';

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, sector, role, cpf, phone, department, position } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      throw new AppError('Usuário já existe', 400);
    }

    // Verificar CPF se fornecido
    if (cpf) {
      const existingCpf = await User.findOne({ where: { cpf } });
      if (existingCpf) {
        throw new AppError('CPF já cadastrado', 400);
      }
    }

    const user = await User.create({
      name,
      email,
      password, // será hasheado automaticamente pelo hook beforeCreate
      sector,
      role: role || 'user',
      cpf,
      phone,
      department,
      position,
      isActive: true,
      isEmailVerified: false,
    });

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'default-secret',
      { expiresIn: '7d' } as jwt.SignOptions
    );

    res.status(201).json({
      status: 'success',
      token,
      user: user.toJSON(), // Remove campos sensíveis automaticamente
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw new AppError('Credenciais inválidas', 401);
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new AppError('Credenciais inválidas', 401);
    }

    if (!user.isActive) {
      throw new AppError('Conta desativada', 401);
    }

    // Atualizar último login
    await user.update({ lastLogin: new Date() });

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'default-secret',
      { expiresIn: '7d' } as jwt.SignOptions
    );

    // Gerar refresh token
    const refreshToken = jwt.sign(
      { userId: user.id },
      process.env.JWT_REFRESH_SECRET || 'refresh-secret',
      { expiresIn: '30d' } as jwt.SignOptions
    );

    // Salvar refresh token
    await user.update({ refreshToken });

    res.json({
      status: 'success',
      token,
      refreshToken,
      user: user.toJSON(),
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Remover refresh token do usuário
    const userId = (req as any).userId;
    if (userId) {
      await User.update({ refreshToken: '' }, { where: { id: userId } });
    }

    res.json({
      status: 'success',
      message: 'Logout realizado com sucesso',
    });
  } catch (error) {
    next(error);
  }
};
