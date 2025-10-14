import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as sectorController from '../controllers/sector.controller';

const router = Router();

router.use(authenticate);

router.get('/', sectorController.getSectors);
router.get('/:sectorId/stats', sectorController.getSectorStats);
router.get('/:sectorId/documents', sectorController.getSectorDocuments);
router.get('/:sectorId/processes', sectorController.getSectorProcesses);
router.get('/:sectorId', sectorController.getSector);

export default router;
