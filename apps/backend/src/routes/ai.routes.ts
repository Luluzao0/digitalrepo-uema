import { Router } from 'express';
import { authenticate } from '../middleware/auth';
import * as aiController from '../controllers/ai.controller';

const router = Router();

router.use(authenticate);

// Chat com assistente IA
router.post('/chat', aiController.chat);

// Análise de documentos com IA
router.post('/analyze-document/:documentId', aiController.analyzeDocument);

// Busca semântica
router.post('/search-semantic', aiController.searchSemantic);

// Sugestões para processos
router.post('/suggest-process/:processId', aiController.suggestProcessActions);

// Categorização automática
router.post('/auto-categorize', aiController.autoCategorize);

export default router;
