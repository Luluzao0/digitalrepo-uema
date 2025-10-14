import { Request, Response, NextFunction } from 'express';
import { CohereClient } from 'cohere-ai';
import Document from '../models/Document';
import Process from '../models/Process';
import { AppError } from '../middleware/errorHandler';
import { Op } from 'sequelize';

// Inicializar Cohere Client
const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY || '',
});

// Chat com assistente IA
export const chat = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { message, conversationHistory } = req.body;

    if (!message) {
      throw new AppError('Mensagem é obrigatória', 400);
    }

    // Construir contexto sobre o sistema UEMA
    const systemContext = `Você é um assistente virtual do Repositório Digital da UEMA (Universidade Estadual do Maranhão).
    
Você ajuda usuários com:
- Navegação no sistema
- Busca de documentos e processos
- Informações sobre os setores: PROGEP, PROPLAD, Protocolo, PROEXAE, PPG, PROG
- Dúvidas gerais sobre procedimentos universitários

Seja educado, claro e objetivo nas respostas.`;

    // Preparar histórico de conversa para Cohere
    const chatHistory = conversationHistory?.map((msg: any) => ({
      role: msg.role === 'user' ? 'USER' : 'CHATBOT',
      message: msg.content,
    })) || [];

    // Chamar API Cohere
    const response = await cohere.chat({
      message: message,
      chatHistory: chatHistory,
      preamble: systemContext,
      model: 'command-r-plus', // Modelo mais recente
      temperature: 0.7,
      maxTokens: 500,
    });

    res.json({
      status: 'success',
      data: {
        message: response.text,
      },
    });
  } catch (error) {
    console.error('Erro Cohere Chat:', error);
    next(error);
  }
};

// Analisar documento com IA
export const analyzeDocument = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { documentId } = req.params;

    const document = await Document.findByPk(documentId);
    if (!document) {
      throw new AppError('Documento não encontrado', 404);
    }

    // Preparar texto para análise
    const documentText = `
Título: ${document.title}
Descrição: ${document.description || 'N/A'}
Setor: ${document.sector}
Categoria: ${document.category}
Tags: ${document.tags.join(', ')}
Texto OCR: ${document.ocrText || 'N/A'}
    `.trim();

    // Usar Cohere para análise
    const response = await cohere.generate({
      prompt: `Analise o seguinte documento e forneça:
1. Resumo em 2-3 frases
2. Palavras-chave principais (5-10)
3. Categoria sugerida
4. Nível de importância (baixo, médio, alto)

Documento:
${documentText}

Análise:`,
      model: 'command',
      maxTokens: 300,
      temperature: 0.5,
    });

    const analysis = response.generations[0].text.trim();

    // Gerar tags com IA
    const tagsResponse = await cohere.generate({
      prompt: `Extraia as palavras-chave mais importantes do texto abaixo em formato de lista, separadas por vírgula:

${documentText}

Palavras-chave:`,
      model: 'command',
      maxTokens: 100,
      temperature: 0.3,
    });

    const aiTags = tagsResponse.generations[0].text
      .trim()
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0);

    // Atualizar documento com análise IA
    await document.update({
      aiSummary: analysis,
      aiTags: aiTags,
    });

    res.json({
      status: 'success',
      data: {
        analysis,
        aiTags,
        document: document.toJSON(),
      },
    });
  } catch (error) {
    console.error('Erro Cohere Analyze:', error);
    next(error);
  }
};

// Busca semântica de documentos
export const searchSemantic = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { query, sector, limit = 10 } = req.body;

    if (!query) {
      throw new AppError('Query é obrigatória', 400);
    }

    // Buscar documentos do setor (se especificado)
    const whereClause: any = {
      isArchived: false,
      status: 'approved',
    };

    if (sector) {
      whereClause.sector = sector;
    }

    const documents = await Document.findAll({
      where: whereClause,
      attributes: ['id', 'title', 'description', 'sector', 'category', 'tags', 'aiSummary'],
      limit: 50, // Buscar mais documentos para reranking
    });

    if (documents.length === 0) {
      return res.json({
        status: 'success',
        data: {
          results: [],
          query,
        },
      });
    }

    // Preparar documentos para reranking com Cohere
    const documentsForRerank = documents.map(doc => ({
      id: doc.id.toString(),
      text: `${doc.title}. ${doc.description || ''}. ${doc.aiSummary || ''}. Tags: ${doc.tags.join(', ')}`,
    }));

    // Usar Cohere Rerank para busca semântica
    const rerankResponse = await cohere.rerank({
      model: 'rerank-multilingual-v3.0',
      query: query,
      documents: documentsForRerank.map(d => d.text),
      topN: limit,
      returnDocuments: true,
    });

    // Mapear resultados com scores
    const results = rerankResponse.results.map((result: any) => {
      const doc = documents[result.index];
      return {
        id: doc.id,
        title: doc.title,
        description: doc.description,
        sector: doc.sector,
        category: doc.category,
        tags: doc.tags,
        relevanceScore: result.relevanceScore,
      };
    });

    res.json({
      status: 'success',
      data: {
        results,
        query,
        totalResults: results.length,
      },
    });
  } catch (error) {
    console.error('Erro Cohere Semantic Search:', error);
    next(error);
  }
};

// Gerar sugestões para processos
export const suggestProcessActions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { processId } = req.params;

    const process = await Process.findByPk(processId);
    if (!process) {
      throw new AppError('Processo não encontrado', 404);
    }

    // Preparar contexto do processo
    const processContext = `
ID: ${process.processId}
Título: ${process.title}
Descrição: ${process.description || 'N/A'}
Setor: ${process.sector}
Status: ${process.status}
Prioridade: ${process.priority}
Progresso: ${process.progress}%
Prazo: ${process.dueDate ? process.dueDate.toISOString().split('T')[0] : 'Não definido'}
Categoria: ${process.category}
Tags: ${process.tags.join(', ')}
    `.trim();

    // Usar Cohere para gerar sugestões
    const response = await cohere.generate({
      prompt: `Analise o processo abaixo e sugira:
1. Próximas ações recomendadas (3-5 itens)
2. Possíveis riscos ou bloqueios
3. Estimativa de prazo de conclusão
4. Recomendações de melhoria

Processo:
${processContext}

Análise e Sugestões:`,
      model: 'command',
      maxTokens: 400,
      temperature: 0.6,
    });

    const suggestions = response.generations[0].text.trim();

    // Avaliar risco do processo
    const riskResponse = await cohere.generate({
      prompt: `Avalie o risco do processo abaixo e responda apenas com: "low", "medium" ou "high"

Processo:
Status: ${process.status}
Prioridade: ${process.priority}
Progresso: ${process.progress}%
Prazo: ${process.dueDate ? 'Definido' : 'Não definido'}

Risco:`,
      model: 'command',
      maxTokens: 10,
      temperature: 0.3,
    });

    const aiRisk = riskResponse.generations[0].text.trim().toLowerCase() as 'low' | 'medium' | 'high';

    // Extrair recomendações
    const recommendations = suggestions
      .split('\n')
      .filter(line => line.trim().length > 0)
      .slice(0, 5);

    // Atualizar processo com sugestões IA
    await process.update({
      aiRecommendations: recommendations,
      aiRisk: ['low', 'medium', 'high'].includes(aiRisk) ? aiRisk : 'medium',
    });

    res.json({
      status: 'success',
      data: {
        suggestions,
        aiRisk,
        recommendations,
        process: process.toJSON(),
      },
    });
  } catch (error) {
    console.error('Erro Cohere Process Suggestions:', error);
    next(error);
  }
};

// Categorizar automaticamente um documento ou processo
export const autoCategorize = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { title, description, type } = req.body; // type: 'document' | 'process'

    if (!title) {
      throw new AppError('Título é obrigatório', 400);
    }

    const text = `${title}. ${description || ''}`;

    // Usar Cohere para classificação
    const response = await cohere.classify({
      inputs: [text],
      examples: [
        { text: 'Contratação de servidor', label: 'RH' },
        { text: 'Compra de equipamento', label: 'Compras' },
        { text: 'Solicitação de férias', label: 'RH' },
        { text: 'Manutenção predial', label: 'Infraestrutura' },
        { text: 'Projeto de pesquisa', label: 'Acadêmico' },
        { text: 'Matrícula de aluno', label: 'Acadêmico' },
        { text: 'Pagamento de fornecedor', label: 'Financeiro' },
        { text: 'Orçamento anual', label: 'Financeiro' },
      ],
      model: 'embed-multilingual-v3.0',
    });

    const category = response.classifications[0].prediction;
    const confidence = response.classifications[0].confidence;

    res.json({
      status: 'success',
      data: {
        category,
        confidence,
        suggestedTags: [category, type === 'document' ? 'Documento' : 'Processo'],
      },
    });
  } catch (error) {
    console.error('Erro Cohere Categorize:', error);
    next(error);
  }
};
