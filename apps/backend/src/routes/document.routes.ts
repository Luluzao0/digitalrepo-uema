import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as documentController from '../controllers/document.controller';

const router = Router();

router.use(authenticate);

router.get('/', documentController.getDocuments);
router.get('/:id', documentController.getDocument);
router.post('/', documentController.createDocument);
router.put('/:id', documentController.updateDocument);
router.delete('/:id', documentController.deleteDocument);
router.post('/:id/approve', documentController.approveDocument);
router.post('/:id/reject', documentController.rejectDocument);
router.post('/:id/download', documentController.downloadDocument);

export default router;
