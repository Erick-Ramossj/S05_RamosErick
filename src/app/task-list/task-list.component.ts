import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-task-list',
  standalone: true,
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {

  @Input() tareas: any[] = [];

  @Output() eliminar = new EventEmitter<number>();
  @Output() toggle = new EventEmitter<number>();

}