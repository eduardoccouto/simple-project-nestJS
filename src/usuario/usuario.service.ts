import { Injectable } from '@nestjs/common';
import { Usuario } from './usuario.entity';



@Injectable()
export class UsuarioService {

    usuarios: Array<Usuario> = [];

    criaUsuario(usuario : Usuario): any {

        this.usuarios.push(usuario);

        return 'Usuário cadastrado' ;
    }

    listaDeUsuario() : any{
        return this.usuarios;
    }



}
