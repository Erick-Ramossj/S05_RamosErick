import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule], // 👈 ESTO SOLUCIONA TODO
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {

  @Input() tareas: any[] = [];

  @Output() eliminar = new EventEmitter<number>();
  @Output() toggle = new EventEmitter<number>();

}