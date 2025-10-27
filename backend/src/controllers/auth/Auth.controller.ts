import { gerarToken } from "../../jwt.config";
import { UsuarioJWT } from "../../jwt.config";

export default class AuthController {
    private authRepository: any;

    constructor(authRepository: any) {
        this.authRepository = authRepository
    }

    async getUsuario(id_perfil: number) {
        const usuario = await this.authRepository.getPerfil(id_perfil)
        const dados: UsuarioJWT = {
            id: usuario.id,
            nome: usuario.nome,
            funcao: usuario.tipo_perfil
        }
        return dados
    }

    async gerarToken(id_perfil: number) {
        const usuario: UsuarioJWT = await this.getUsuario(id_perfil)
        const token = gerarToken(usuario);
        return token
    }

    async cadastrar(req: any, res: any) {
        try {
            const { userData } = req.body;
            const resp = await this.authRepository.cadastrar(userData)
            const token = await this.gerarToken(resp)
            return res.status(200).json({ message: 'Login bem-sucedido', token });

        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async login(req: any, res: any) {
        try {
            const { userData } = req.body;
            const usuario = await this.authRepository.login(userData)

            if (!usuario) {
                const msg = 'Usuario Não encontrado'
                res.status(500).json(msg)
            } else {
                // Gerar o token JWT
                const token = await this.gerarToken(usuario.id);
                return res.status(201).json({ message: 'Login bem-sucedido', token });
            }
        } catch (error: any) {
            throw new Error(error.message)
        }
    }

    async getToken(req: any, res: any) {
        try {
            // Acessa os dados do usuário do objeto 'req', que foi populado pelo middleware 'verificarToken'
            const user = req.user;
            if (!user) {
                return res.status(404).json({ message: 'Usuário não encontrado' });
            }

            // Caso o usuário esteja autenticado, retorna as informações dele (pode customizar o que retornar)
            return res.status(200).json({
                user: {
                    id: user.userId,
                    email: user.email,
                    nome: user.nome,
                    // Você pode adicionar mais informações que forem necessárias
                },
            });
        } catch (error) {
            console.error('Erro ao obter informações do usuário', error);
            return res.status(500).json({ message: 'Erro ao obter informações do usuário' });
        }
    }
}