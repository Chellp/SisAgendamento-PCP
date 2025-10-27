const jwt = require('jsonwebtoken');
require('dotenv').config();

export interface UsuarioJWT {
    id: number,
    nome: string,
    funcao: string
}

import { Request, Response, NextFunction } from 'express';

// Estendendo a tipagem do Express para adicionar a propriedade `user` em `Request`
interface CustomRequest extends Request {
    user?: any; // ou definir um tipo mais específico, como `User`
}

export const gerarToken = (user: UsuarioJWT) => {
    return jwt.sign({
        id: user.id,
        nome: user.nome,
        funcao: user.funcao
    },
        process.env.JWT_SECRET,
        { expiresIn: '1h' });
};


export const verificarToken = (req: CustomRequest, res: Response, next: NextFunction) => {
    // Extraindo o token do cabeçalho da requisição
    const token = req.headers['authorization']?.split(' ')[1]; // 'Bearer <token>'

    if (!token) {
        return res.status(403).json({ message: 'Token não fornecido' });
    }

    try {
        // Verificando o token
        const decoded = jwt.verify(token, process.env.JWT_SECRET as string); // Seu segredo aqui
        req.user = decoded; // Adiciona a informação do usuário ao req
        next(); // Passa o controle para o próximo middleware ou rota
    } catch (error) {
        return res.status(401).json({ message: 'Token inválido ou expirado' });
    }
};