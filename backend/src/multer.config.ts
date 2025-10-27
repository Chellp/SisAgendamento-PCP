import multer from 'multer';
import path from 'path';

export const multerConfig = (diretorio: string) => {
    console.log(diretorio);
    
    const storage = multer.diskStorage({
        destination: (req, file, cb) => {
            cb(null, diretorio); 
        },
        filename: (req, file, cb) => {
            cb(null, `${Date.now()}-${file.originalname}`);
        }
    });

    const fileFilter = (req: any, file: any, cb: any) => {
        if (file.mimetype === 'application/pdf') {
            cb(null, true);
        } else {
            cb(new Error('Somente arquivos PDF são permitidos'), false);
        }
    };

    const limits = {
        fileSize: 10 * 1024 * 1024 // 10MB
    };

    return multer({ storage, fileFilter, limits });
};
