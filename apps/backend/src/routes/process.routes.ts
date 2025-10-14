import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as processController from '../controllers/process.controller';

const router = Router();

router.use(authenticate);

router.get('/', processController.getProcesses);
router.get('/by-process-id/:processId', processController.getProcessByProcessId);
router.get('/:id', processController.getProcess);
router.post('/', processController.createProcess);
router.put('/:id', processController.updateProcess);
router.patch('/:id/status', processController.updateProcessStatus);
router.post('/:id/history', processController.addProcessHistory);
router.delete('/:id', processController.deleteProcess);

export default router;
