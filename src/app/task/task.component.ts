import { Component, computed, Input, input, signal } from '@angular/core';
import { TaskItemComponent } from "./task-item/task-item.component";
import { User } from '../user/user.model';
import { NewTaskComponent } from "./new-task/new-task.component";
import { NewTaskData, Task } from './task.model';
import { CurrencyPipe } from '@angular/common';
import { TaskService } from './task.service';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [TaskItemComponent, NewTaskComponent],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})

export class TaskComponent {
  @Input({required: true}) user! :User;

  isAddingTask = false;

  // selectedUserTask = computed(() => this.taskService.getUserTask(this.user().id));

  get selectedUserTask() {
    return this.taskService.getUserTask(this.user.id);
  }

  onCompleteTask(id: string) {
    //this.tasks.update((currentTask) => currentTask.filter((t) => t.id !== id));
  }

  onStartAddTask() {
    this.isAddingTask = true;
  }
  
  onCloseAddTask() {
    this.isAddingTask = false;
  }

  constructor(private taskService: TaskService) {}
}
