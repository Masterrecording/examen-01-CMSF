import { Controller, Get, Param, ParseIntPipe, Post, Body, Put, Delete } from '@nestjs/common';
import { AeropuertosService } from './aeropuertos.service';
import { Aeropuerto } from './models/aeropuerto';
import { CreateAeropuertoDto } from './dto/create-aeropuerto.dto';

@Controller('aeropuertos')
export class AeropuertosController {

    constructor(private AeropuertoService: AeropuertosService) {}


	@Get()
	getAll(): Aeropuerto[] {
		return this.AeropuertoService.getAllAeropuertos();
	}

	@Get(':id')
	getOne(@Param('id', ParseIntPipe) id: number): Aeropuerto {
		return this.AeropuertoService.getAeropuertoById(id);
	}

	@Post()
	create(@Body() nuevoAeropuerto: CreateAeropuertoDto): Aeropuerto {
		return this.AeropuertoService.createAeropuerto(nuevoAeropuerto);
	}

	@Put(':id')
	update(@Param('id', ParseIntPipe) id: number, @Body() aeropuertoActualizado: CreateAeropuertoDto): Aeropuerto {
		return this.AeropuertoService.updateAeropuerto(id, aeropuertoActualizado);
	}

	@Delete(':id')
	delete(@Param('id', ParseIntPipe) id: number): void {
		this.AeropuertoService.deleteAeropuerto(id);
	}


}
