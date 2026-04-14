import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-input.component.html'
})
export class TaskInputComponent {

  tarea: string = '';

  @Output() tareaAgregada = new EventEmitter<string>();

  agregarTarea() {
    if (this.tarea.trim() === '') return;
    this.tareaAgregada.emit(this.tarea);
    this.tarea = '';
  }
}