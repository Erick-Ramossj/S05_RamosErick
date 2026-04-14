import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskInputComponent } from './task-input/task-input.component';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskService } from './task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, TaskInputComponent, TaskListComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {

  tareas: any[] = [];

  constructor(private taskService: TaskService) {
    this.tareas = this.taskService.getTareas();
  }

  agregarTarea(texto: string) {
    this.taskService.agregarTarea(texto);
  }

  eliminarTarea(index: number) {
    this.taskService.eliminarTarea(index);
  }

  toggleTarea(index: number) {
    this.taskService.toggleTarea(index);
  }
}