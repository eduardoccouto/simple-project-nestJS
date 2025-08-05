import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsuarioService } from './usuario.service';
import { Usuario } from './usuario.entity';

@Controller('usuario')
export class UsuarioController {
    constructor(private readonly usuarioService: UsuarioService) { }

    @Post('cadastro')
    adicionaUsuario(@Body() novoUsuario : Usuario): string {
        return this.usuarioService.criaUsuario(novoUsuario)
    }

    @Get('listagem')
    listaUsuarios() : any {
        return this.usuarioService.listaDeUsuario();
    }
    
}
