export interface Personal {
  id: string;
  nombre: string;
  cargo: string;
  horasTrabajadas: number;
}

export interface Material {
  id: string;
  item: string;
  unidad: string;
  cantidad: number;
}

export interface ParteDiario {
  id: string;
  fecha: string;
  numeroParte: string;
  responsable: string;
  personal: Personal[];
  actividades: string;
  materiales: Material[];
  observaciones: string;
  clima: 'soleado' | 'nublado' | 'lluvia';
  estado: 'pendiente' | 'aprobado';
}

export interface Maquinaria {
  id: string;
  descripcion: string;
  operador: string;
  horometroInicial: number;
  horometroFinal: number;
  combustible: number;
  rendimiento: number;
  estado: 'Operativo' | 'Mantenimiento' | 'Inactivo';
  observaciones: string;
}
