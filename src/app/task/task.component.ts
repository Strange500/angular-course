import { Component, computed, input, signal } from '@angular/core';
import { TaskItemComponent } from "./task-item/task-item.component";
import { User } from '../user/user.model';
import { NewTaskComponent } from "./new-task/new-task.component";
import { NewTaskData, Task } from './task.model';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [TaskItemComponent, NewTaskComponent],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})

export class TaskComponent {
  user = input.required<User>();
  tasks = signal([
    {
    id: 't1',
    userId: 'u1',
    title: 'Master Angular',
    summary:
      'Learn all the basic and advanced features of Angular & how to apply them.',
    dueDate: '2025-12-31',
  },
  {
    id: 't2',
    userId: 'u3',
    title: 'Build first prototype',
    summary: 'Build a first prototype of the online shop website',
    dueDate: '2024-05-31',
  },
  {
    id: 't3',
    userId: 'u3',
    title: 'Prepare issue template',
    summary:
      'Prepare and describe an issue template which will help with project management',
    dueDate: '2024-06-15',
  },
  ]);

  isAddingTask = false;

  selectedUserTask = computed(() => this.tasks().filter((t)=> t.userId === this.user().id));

  onCompleteTask(id: string) {
    this.tasks.update((currentTask) => currentTask.filter((t) => t.id !== id));
  }

  onStartAddTask() {
    this.isAddingTask = true;
  }
  
  onSopAddTask() {
    this.isAddingTask = false;
  }

  onAddTask(taskData: NewTaskData) {
    this.tasks.update((currenttask) => {
    return [{
        id: new Date().getTime().toString(),
        userId: this.user().id,
        title: taskData.title,
        summary: taskData.summary,
        dueDate: taskData.date,
      }, ...currenttask]; 
    });
    this.isAddingTask = false;
  }
}
