import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'v3consultoria-secret-key-2026';

app.use(cors());
app.use(express.json());

// Middleware de Autenticação
const authenticateToken = (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (token == null) return res.status(401).json({ error: 'Token não fornecido' });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: 'Token inválido ou expirado' });
    req.user = user;
    next();
  });
};

// --- ROTAS PÚBLICAS ---

// Healthcheck
app.get('/', (req, res) => {
  res.json({ message: 'V3 Consultoria API is running', status: 'ok' });
});

// Endpoint de contato
app.post('/api/contato', async (req, res) => {
  try {
    const { nome, email, telefone, mensagem } = req.body;
    
    if (!nome || !email || !mensagem) {
      return res.status(400).json({ error: 'Nome, email e mensagem são obrigatórios.' });
    }

    const novoContato = await prisma.contato.create({
      data: {
        nome,
        email,
        telefone: telefone || null,
        mensagem
      }
    });

    res.status(201).json({ success: true, message: 'Mensagem recebida com sucesso.', data: novoContato });
  } catch (error) {
    console.error('Erro ao processar contato:', error);
    res.status(500).json({ error: 'Erro interno no servidor ao processar sua solicitação.' });
  }
});

// Endpoint de Login
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { username }
    });

    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '8h' });

    res.json({ token, username: user.username });
  } catch (error) {
    console.error('Erro no login:', error);
    res.status(500).json({ error: 'Erro interno no servidor' });
  }
});

// --- ROTAS PRIVADAS ---

// Listar contatos recebidos
app.get('/api/admin/contatos', authenticateToken, async (req, res) => {
  try {
    const contatos = await prisma.contato.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(contatos);
  } catch (error) {
    console.error('Erro ao buscar contatos:', error);
    res.status(500).json({ error: 'Erro interno ao buscar dados' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
