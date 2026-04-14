import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  tareas: { texto: string, completada: boolean }[] = [
    { texto: 'Tarea 1', completada: false },
    { texto: 'Tarea 2', completada: false }
  ];

  getTareas() {
    return this.tareas;
  }

  agregarTarea(texto: string) {
    this.tareas.push({ texto, completada: false });
  }

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }

  toggleTarea(index: number) {
    this.tareas[index].completada = !this.tareas[index].completada;
  }
}