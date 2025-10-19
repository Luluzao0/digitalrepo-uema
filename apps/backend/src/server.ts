import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import { errorHandler } from './middleware/errorHandler';
import authRoutes from './routes/auth.routes';
import documentRoutes from './routes/document.routes';
import processRoutes from './routes/process.routes';
import sectorRoutes from './routes/sector.routes';
import aiRoutes from './routes/ai.routes';

dotenv.config();

const app: Application = express();
const PORT = parseInt(process.env.PORT || '5000', 10);

// Middleware
app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    // Permitir requisições de:
    // 1. Web em desenvolvimento (localhost:5173 e localhost:3000)
    // 2. App mobile no emulador Android (10.0.2.2)
    // 3. App mobile em celular físico (qualquer IP na rede local)
    const allowedOrigins = [
      'http://localhost:3000',
      'http://localhost:5173',
      'http://localhost:8081',
      'http://10.0.2.2:5000',
      'http://10.0.2.2:8081',
      /^http:\/\/192\.168\.\d+\.\d+/,  // Aceita qualquer IP na rede local 192.168.x.x
      /^http:\/\/127\.0\.0\.1/,
    ];
    
    // Se não houver origin (requisições de arquivo local ou sem header)
    if (!origin) {
      return callback(null, true);
    }
    
    const isAllowed = allowedOrigins.some(allowed => {
      if (allowed instanceof RegExp) {
        return allowed.test(origin);
      }
      return allowed === origin;
    });
    
    if (isAllowed) {
      callback(null, true);
    } else {
      console.log(`[CORS] Rejeitado origin: ${origin}`);
      callback(new Error('CORS não permitido para este origin'));
    }
  },
  credentials: true,
}));
app.use(compression());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Debug endpoint - teste de conexão
app.get('/api/test', (req, res) => {
  res.json({ 
    status: 'ok',
    message: 'Conexão bem-sucedida com o backend!',
    timestamp: new Date().toISOString(),
    origin: req.headers.origin,
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/processes', processRoutes);
app.use('/api/sectors', sectorRoutes);
app.use('/api/ai', aiRoutes);

// Error handling
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    console.log('[SERVER] Conectando ao banco de dados...');
    await connectDatabase();
    console.log('[SERVER] Banco de dados conectado com sucesso');
    
    console.log(`[SERVER] Iniciando servidor na porta ${PORT}...`);
    const server = app.listen(PORT, () => {
      console.log(`[SERVER] ✅ Servidor iniciado!`);
      console.log(`[SERVER] URL: http://localhost:${PORT}`);
      console.log(`[SERVER] Health: http://localhost:${PORT}/health`);
      console.log(`[SERVER] Test: http://localhost:${PORT}/api/test`);
      console.log(`[SERVER] Running on port ${PORT}`);
      console.log(`[ENV] ${process.env.NODE_ENV}`);
      console.log(`[CORS] Enabled for: ${process.env.CORS_ORIGIN}`);
    });
    
    server.on('error', (err: any) => {
      console.error('[SERVER ERROR]', err);
    });
    
  } catch (error) {
    console.error('[ERROR] Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;
