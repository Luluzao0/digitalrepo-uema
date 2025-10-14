import { Request, Response, NextFunction } from 'express';
import Document from '../models/Document';
import User from '../models/User';
import { AppError } from '../middleware/errorHandler';
import { Op } from 'sequelize';

// Listar documentos
export const getDocuments = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      sector,
      category,
      status,
      isPublic,
      isArchived,
      search,
      page = 1,
      limit = 10,
    } = req.query;

    const whereClause: any = {};

    if (sector) whereClause.sector = sector;
    if (category) whereClause.category = category;
    if (status) whereClause.status = status;
    if (isPublic !== undefined) whereClause.isPublic = isPublic === 'true';
    if (isArchived !== undefined) whereClause.isArchived = isArchived === 'true';

    if (search) {
      whereClause[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const offset = (Number(page) - 1) * Number(limit);

    const { count, rows: documents } = await Document.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: 'uploader',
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

// Buscar documento por ID
export const getDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const document = await Document.findByPk(id, {
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'name', 'email', 'sector', 'department'],
        },
      ],
    });

    if (!document) {
      throw new AppError('Documento não encontrado', 404);
    }

    // Incrementar contagem de visualizações
    await document.update({ viewCount: document.viewCount + 1 });

    res.json({
      status: 'success',
      data: { document },
    });
  } catch (error) {
    next(error);
  }
};

// Criar documento
export const createDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      title,
      description,
      fileUrl,
      fileName,
      fileSize,
      mimeType,
      fileExtension,
      sector,
      category,
      tags,
      isPublic,
    } = req.body;

    const userId = (req as any).user.id;

    const document = await Document.create({
      title,
      description,
      fileUrl,
      fileName,
      fileSize,
      mimeType,
      fileExtension,
      sector,
      category,
      tags: tags || [],
      uploadedById: userId,
      isPublic: isPublic || false,
    });

    const documentWithUser = await Document.findByPk(document.id, {
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
    });

    res.status(201).json({
      status: 'success',
      data: { document: documentWithUser },
    });
  } catch (error) {
    next(error);
  }
};

// Atualizar documento
export const updateDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    const document = await Document.findByPk(id);

    if (!document) {
      throw new AppError('Documento não encontrado', 404);
    }

    // Verificar permissão (apenas dono ou admin/manager)
    if (
      document.uploadedById !== userId &&
      !['admin', 'manager'].includes(userRole)
    ) {
      throw new AppError('Sem permissão para editar este documento', 403);
    }

    const {
      title,
      description,
      category,
      tags,
      isPublic,
      isArchived,
    } = req.body;

    await document.update({
      title: title || document.title,
      description: description !== undefined ? description : document.description,
      category: category || document.category,
      tags: tags || document.tags,
      isPublic: isPublic !== undefined ? isPublic : document.isPublic,
      isArchived: isArchived !== undefined ? isArchived : document.isArchived,
    });

    const updatedDocument = await Document.findByPk(id, {
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
    });

    res.json({
      status: 'success',
      data: { document: updatedDocument },
    });
  } catch (error) {
    next(error);
  }
};

// Deletar documento
export const deleteDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    const document = await Document.findByPk(id);

    if (!document) {
      throw new AppError('Documento não encontrado', 404);
    }

    // Verificar permissão (apenas admin/manager)
    if (!['admin', 'manager'].includes(userRole)) {
      throw new AppError('Sem permissão para deletar documentos', 403);
    }

    await document.destroy();

    res.json({
      status: 'success',
      message: 'Documento deletado com sucesso',
    });
  } catch (error) {
    next(error);
  }
};

// Aprovar documento
export const approveDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    // Apenas admin/manager pode aprovar
    if (!['admin', 'manager'].includes(userRole)) {
      throw new AppError('Sem permissão para aprovar documentos', 403);
    }

    const document = await Document.findByPk(id);

    if (!document) {
      throw new AppError('Documento não encontrado', 404);
    }

    await document.update({
      status: 'approved',
      approvedBy: userId,
      approvedAt: new Date(),
    });

    const updatedDocument = await Document.findByPk(id, {
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
    });

    res.json({
      status: 'success',
      data: { document: updatedDocument },
    });
  } catch (error) {
    next(error);
  }
};

// Rejeitar documento
export const rejectDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    // Apenas admin/manager pode rejeitar
    if (!['admin', 'manager'].includes(userRole)) {
      throw new AppError('Sem permissão para rejeitar documentos', 403);
    }

    const document = await Document.findByPk(id);

    if (!document) {
      throw new AppError('Documento não encontrado', 404);
    }

    await document.update({
      status: 'rejected',
      rejectedBy: userId,
      rejectedAt: new Date(),
      rejectionReason: reason || 'Não especificado',
    });

    const updatedDocument = await Document.findByPk(id, {
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'name', 'email', 'sector'],
        },
      ],
    });

    res.json({
      status: 'success',
      data: { document: updatedDocument },
    });
  } catch (error) {
    next(error);
  }
};

// Incrementar download
export const downloadDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;

    const document = await Document.findByPk(id);

    if (!document) {
      throw new AppError('Documento não encontrado', 404);
    }

    await document.update({ downloadCount: document.downloadCount + 1 });

    res.json({
      status: 'success',
      data: {
        fileUrl: document.fileUrl,
        fileName: document.fileName,
      },
    });
  } catch (error) {
    next(error);
  }
};
