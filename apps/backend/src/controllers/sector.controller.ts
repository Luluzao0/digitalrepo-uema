import { Request, Response, NextFunction } from 'express';
import Document from '../models/Document';
import Process from '../models/Process';
import User from '../models/User';
import { AppError } from '../middleware/errorHandler';

// Lista de setores da UEMA
const SECTORS = [
  {
    id: 'PROGEP',
    name: 'Pró-Reitoria de Gestão de Pessoas',
    description: 'Responsável pela gestão de recursos humanos da universidade',
  },
  {
    id: 'PROPLAD',
    name: 'Pró-Reitoria de Planejamento e Administração',
    description: 'Responsável pelo planejamento e administração institucional',
  },
  {
    id: 'Protocolo',
    name: 'Setor de Protocolo',
    description: 'Responsável pelo recebimento e tramitação de documentos',
  },
  {
    id: 'PROEXAE',
    name: 'Pró-Reitoria de Extensão e Assuntos Estudantis',
    description: 'Responsável por extensão universitária e assuntos estudantis',
  },
  {
    id: 'PPG',
    name: 'Programa de Pós-Graduação',
    description: 'Responsável pelos cursos de pós-graduação',
  },
  {
    id: 'PROG',
    name: 'Pró-Reitoria de Graduação',
    description: 'Responsável pelos cursos de graduação',
  },
];

// Listar todos os setores
export const getSectors = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Buscar estatísticas de cada setor
    const sectorsWithStats = await Promise.all(
      SECTORS.map(async (sector) => {
        const documentCount = await Document.count({
          where: { sector: sector.id },
        });

        const processCount = await Process.count({
          where: { sector: sector.id },
        });

        const userCount = await User.count({
          where: { sector: sector.id },
        });

        return {
          ...sector,
          stats: {
            documents: documentCount,
            processes: processCount,
            users: userCount,
          },
        };
      })
    );

    res.json({
      status: 'success',
      data: {
        sectors: sectorsWithStats,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Buscar setor por ID
export const getSector = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sectorId } = req.params;

    const sector = SECTORS.find((s) => s.id === sectorId);

    if (!sector) {
      throw new AppError('Setor não encontrado', 404);
    }

    // Buscar estatísticas do setor
    const documentCount = await Document.count({
      where: { sector: sectorId },
    });

    const processCount = await Process.count({
      where: { sector: sectorId },
    });

    const userCount = await User.count({
      where: { sector: sectorId },
    });

    // Documentos recentes
    const recentDocuments = await Document.findAll({
      where: { sector: sectorId },
      limit: 5,
      order: [['createdAt', 'DESC']],
      attributes: ['id', 'title', 'category', 'status', 'createdAt'],
    });

    // Processos recentes
    const recentProcesses = await Process.findAll({
      where: { sector: sectorId },
      limit: 5,
      order: [['createdAt', 'DESC']],
      attributes: ['id', 'processId', 'title', 'status', 'priority', 'createdAt'],
    });

    res.json({
      status: 'success',
      data: {
        sector: {
          ...sector,
          stats: {
            documents: documentCount,
            processes: processCount,
            users: userCount,
          },
          recentDocuments,
          recentProcesses,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Estatísticas detalhadas do setor
export const getSectorStats = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sectorId } = req.params;

    const sector = SECTORS.find((s) => s.id === sectorId);

    if (!sector) {
      throw new AppError('Setor não encontrado', 404);
    }

    // Estatísticas de documentos
    const documentStats = {
      total: await Document.count({ where: { sector: sectorId } }),
      pending: await Document.count({
        where: { sector: sectorId, status: 'pending' },
      }),
      approved: await Document.count({
        where: { sector: sectorId, status: 'approved' },
      }),
      rejected: await Document.count({
        where: { sector: sectorId, status: 'rejected' },
      }),
      archived: await Document.count({
        where: { sector: sectorId, isArchived: true },
      }),
    };

    // Estatísticas de processos
    const processStats = {
      total: await Process.count({ where: { sector: sectorId } }),
      pending: await Process.count({
        where: { sector: sectorId, status: 'pending' },
      }),
      inProgress: await Process.count({
        where: { sector: sectorId, status: 'in_progress' },
      }),
      waiting: await Process.count({
        where: { sector: sectorId, status: 'waiting' },
      }),
      completed: await Process.count({
        where: { sector: sectorId, status: 'completed' },
      }),
      cancelled: await Process.count({
        where: { sector: sectorId, status: 'cancelled' },
      }),
      archived: await Process.count({
        where: { sector: sectorId, isArchived: true },
      }),
    };

    // Processos por prioridade
    const processPriority = {
      low: await Process.count({
        where: { sector: sectorId, priority: 'low' },
      }),
      medium: await Process.count({
        where: { sector: sectorId, priority: 'medium' },
      }),
      high: await Process.count({
        where: { sector: sectorId, priority: 'high' },
      }),
      urgent: await Process.count({
        where: { sector: sectorId, priority: 'urgent' },
      }),
    };

    // Usuários do setor
    const userStats = {
      total: await User.count({ where: { sector: sectorId } }),
      active: await User.count({
        where: { sector: sectorId, isActive: true },
      }),
      admins: await User.count({
        where: { sector: sectorId, role: 'admin' },
      }),
      managers: await User.count({
        where: { sector: sectorId, role: 'manager' },
      }),
    };

    res.json({
      status: 'success',
      data: {
        sector: {
          id: sector.id,
          name: sector.name,
        },
        documents: documentStats,
        processes: processStats,
        processPriority,
        users: userStats,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Buscar documentos do setor
export const getSectorDocuments = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sectorId } = req.params;
    const { status, category, page = 1, limit = 10 } = req.query;

    const sector = SECTORS.find((s) => s.id === sectorId);

    if (!sector) {
      throw new AppError('Setor não encontrado', 404);
    }

    const whereClause: any = { sector: sectorId };
    if (status) whereClause.status = status;
    if (category) whereClause.category = category;

    const offset = (Number(page) - 1) * Number(limit);

    const { count, rows: documents } = await Document.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'name', 'email'],
        },
      ],
      limit: Number(limit),
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      status: 'success',
      data: {
        documents,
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

// Buscar processos do setor
export const getSectorProcesses = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { sectorId } = req.params;
    const { status, priority, page = 1, limit = 10 } = req.query;

    const sector = SECTORS.find((s) => s.id === sectorId);

    if (!sector) {
      throw new AppError('Setor não encontrado', 404);
    }

    const whereClause: any = { sector: sectorId };
    if (status) whereClause.status = status;
    if (priority) whereClause.priority = priority;

    const offset = (Number(page) - 1) * Number(limit);

    const { count, rows: processes } = await Process.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'creator',
          attributes: ['id', 'name', 'email'],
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
