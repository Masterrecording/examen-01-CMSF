import { Injectable } from '@nestjs/common';
import { Aeropuerto } from './models/aeropuerto';
import { CreateAeropuertoDto } from './dto/create-aeropuerto.dto';

@Injectable()
export class AeropuertosService {
    private aeropuertos: Aeropuerto[] = [];
    private idContador = 1;

    createAeropuerto(nuevoAeropuertoDto: CreateAeropuertoDto): Aeropuerto {
        const aeropuerto: Aeropuerto = {
            id: this.idContador,
            nombre: nuevoAeropuertoDto.nombre,
            ciudad: nuevoAeropuertoDto.ciudad,
            pais: nuevoAeropuertoDto.pais,
            codigo: nuevoAeropuertoDto.codigo
        };
        this.aeropuertos.push(aeropuerto);
        this.idContador += 1;
        return aeropuerto;
    }

    getAllAeropuertos(): Aeropuerto[] {
        return this.aeropuertos;
    }

    getAeropuertoById(id: number): Aeropuerto {
        return this.aeropuertos.find((aeropuerto) => aeropuerto.id === id)!;
    }

    updateAeropuerto(id: number, aeropuertoActualizado: CreateAeropuertoDto): Aeropuerto {
        const aeropuertoUpdate = this.getAeropuertoById(id);
        if (aeropuertoUpdate) {
            aeropuertoUpdate.nombre = aeropuertoActualizado.nombre;
            aeropuertoUpdate.ciudad = aeropuertoActualizado.ciudad;
            aeropuertoUpdate.pais = aeropuertoActualizado.pais;
            aeropuertoUpdate.codigo = aeropuertoActualizado.codigo;
        }
        return aeropuertoUpdate;
    }

    deleteAeropuerto(id: number): void {
        this.aeropuertos = this.aeropuertos.filter((aeropuerto) => aeropuerto.id !== id);
    }

}
