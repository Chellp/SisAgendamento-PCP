import fs from 'fs';
import path from 'path';
import { Request, Response } from 'express';
import multer from 'multer';
import { multerConfig } from '../../multer.config';

export default class BoletimPdfController {

    // Método para upload do boletim PDF
    async upload(req: Request, res: Response) {
        try {
            const FILE_PATH = path.join(__dirname, `../../uploads/${new Date().toISOString().split('T')[0]}`);

            // Verifique se o diretório existe, se não, crie-o
            if (!fs.existsSync(FILE_PATH)) {
                fs.mkdirSync(FILE_PATH, { recursive: true });
            }

            const upload = multerConfig(FILE_PATH);

            // Processando o arquivo com multer
            upload.single('pdf_boletim')(req, res, async (err: any) => {
                console.log(req.body);
                console.log(req.file);

                if (err instanceof multer.MulterError) {
                    return res.status(400).json({ error: 'Erro no upload de arquivo', message: err.message });
                }
                if (err) {
                    return res.status(400).json({ error: 'Erro desconhecido', message: err.message });
                }

                // Verifica se o arquivo foi enviado corretamente
                if (!req.file) {
                    return res.status(400).json({ error: 'Nenhum arquivo foi enviado' });
                }

                // Verifica se o arquivo é PDF
                if (req.file.mimetype !== 'application/pdf') {
                    return res.status(400).json({ error: 'O arquivo enviado deve ser um PDF' });
                }

                // Criação da entrada de boletim
                const boletim = {
                    nomeArquivo: req.file.originalname,
                    caminhoArquivo: req.file.path,
                    tipoArquivo: req.file.mimetype,
                    tamanhoArquivo: req.file.size,
                    dataUpload: new Date(),
                };

                console.log(boletim);

                return res.status(201).json({
                    message: 'Boletim enviado com sucesso',
                    file: req.file,
                    nomePaciente: 'nomePaciente'
                });
            });
        } catch (error: any) {
            return res.status(500).json({ error: 'Erro ao processar o upload', message: error.message });
        }
    }
}
