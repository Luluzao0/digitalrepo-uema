import { Request, Response, NextFunction } from 'express';
import Process from '../models/Process';
import User from '../models/User';
import { AppError } from '../middleware/errorHandler';
import { Op } from 'sequelize';

// Listar processos
export const getProcesses = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      sector,
      status,
      priority,
      category,
      isArchived,
      search,
      page = 1,
      limit = 10,
    } = req.query;

    const whereClause: any = {};

    if (sector) whereClause.sector = sector;
    if (status) whereClause.status = status;
    if (priority) whereClause.priority = priority;
    if (category) whereClause.category = category;
    if (isArchived !== undefined) whereClause.isArchived = isArchived === 'true';

    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
        { processId: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const offset = (Number(page) - 1) * Number(limit);

    const { count, rows: processes } = await Process.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
      limit: Number(limit),
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      status: 'success',
      data: {
        processes,
        pagination: {
          total: count,
          page: Number(page),
          limit: Number(limit),
          totalPages: Math.ceil(count / Number(limit)),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Buscar processo por ID
export const getProcess = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const process = await Process.findByPk(id, {
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email', 'sector', 'department'],
        },
      ],
    });

    if (!process) {
      throw new AppError('Processo não encontrado', 404);
    }

    res.json({
      status: 'success',
      data: { process },
    });
  } catch (error) {
    next(error);
  }
};

// Criar processo
export const createProcess = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      processId,
      title,
      description,
      sector,
      priority,
      category,
      subcategory,
      tags,
      dueDate,
      assignedTo,
      approvers,
      reviewers,
      estimatedHours,
      customFields,
    } = req.body;

    const userId = (req as any).user.id;

    // Verificar se processId já existe
    const existingProcess = await Process.findOne({ where: { processId } });
    if (existingProcess) {
      throw new AppError('ID de processo já existe', 400);
    }

    const process = await Process.create({
      processId,
      title,
      description,
      sector,
      status: 'pending',
      priority: priority || 'medium',
      category,
      subcategory,
      tags: tags || [],
      dueDate: dueDate ? new Date(dueDate) : undefined,
      assignedTo: assignedTo || [],
      approvers: approvers || [],
      reviewers: reviewers || [],
      estimatedHours,
      customFields: customFields || {},
      createdById: userId,
    });

    const processWithUser = await Process.findByPk(process.id, {
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
    });

    res.status(201).json({
      status: 'success',
      data: { process: processWithUser },
    });
  } catch (error) {
    next(error);
  }
};

// Atualizar processo
export const updateProcess = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    const process = await Process.findByPk(id);

    if (!process) {
      throw new AppError('Processo não encontrado', 404);
    }

    // Verificar permissão
    if (
      process.createdById !== userId &&
      !['admin', 'manager'].includes(userRole)
    ) {
      throw new AppError('Sem permissão para editar este processo', 403);
    }

    const updateData = { ...req.body };
    delete updateData.id;
    delete updateData.processId; // Não permitir alterar processId
    delete updateData.createdById;

    await process.update(updateData);

    const updatedProcess = await Process.findByPk(id, {
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
    });

    res.json({
      status: 'success',
      data: { process: updatedProcess },
    });
  } catch (error) {
    next(error);
  }
};

// Atualizar status do processo
export const updateProcessStatus = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { status, progress } = req.body;
    const userId = (req as any).user.id;

    const process = await Process.findByPk(id);

    if (!process) {
      throw new AppError('Processo não encontrado', 404);
    }

    const updateData: any = {};

    if (status) {
      updateData.status = status;

      if (status === 'in_progress' && !process.startedAt) {
        updateData.startedAt = new Date();
      } else if (status === 'completed') {
        updateData.completedAt = new Date();
        updateData.progress = 100;
      } else if (status === 'cancelled') {
        updateData.cancelledAt = new Date();
      }
    }

    if (progress !== undefined) {
      updateData.progress = Math.min(100, Math.max(0, progress));
    }

    await process.update(updateData);

    const updatedProcess = await Process.findByPk(id, {
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
    });

    res.json({
      status: 'success',
      data: { process: updatedProcess },
    });
  } catch (error) {
    next(error);
  }
};

// Adicionar entrada no histórico
export const addProcessHistory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { action, notes } = req.body;
    const userId = (req as any).user.id;
    const userName = (req as any).user.name;

    const process = await Process.findByPk(id);

    if (!process) {
      throw new AppError('Processo não encontrado', 404);
    }

    const historyEntry = {
      timestamp: new Date(),
      userId,
      userName,
      action,
      notes: notes || '',
    };

    const currentHistory = Array.isArray(process.history) ? process.history : [];
    const updatedHistory = [...currentHistory, historyEntry];

    await process.update({ history: updatedHistory as any });

    const updatedProcess = await Process.findByPk(id, {
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
    });

    res.json({
      status: 'success',
      data: { process: updatedProcess },
    });
  } catch (error) {
    next(error);
  }
};

// Deletar processo
export const deleteProcess = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const userRole = (req as any).user.role;

    // Apenas admin pode deletar
    if (userRole !== 'admin') {
      throw new AppError('Sem permissão para deletar processos', 403);
    }

    const process = await Process.findByPk(id);

    if (!process) {
      throw new AppError('Processo não encontrado', 404);
    }

    await process.destroy();

    res.json({
      status: 'success',
      message: 'Processo deletado com sucesso',
    });
  } catch (error) {
    next(error);
  }
};

// Buscar processos por processId
export const getProcessByProcessId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { processId } = req.params;

    const process = await Process.findOne({
      where: { processId },
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
    });

    if (!process) {
      throw new AppError('Processo não encontrado', 404);
    }

    res.json({
      status: 'success',
      data: { process },
    });
  } catch (error) {
    next(error);
  }
};
