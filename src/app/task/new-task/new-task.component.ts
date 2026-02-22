import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTaskData, Task } from '../task.model';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})

export class NewTaskComponent {
  userId = input.required<string>();
  close = output();
  enteredTitle = signal('');
  enteredSummary = signal('');
  enteredDueDate = signal('');

  constructor(private taskService: TaskService) {}
  

  onStopAddingNewTask() {
    this.close.emit();
  }

  onSubmit() {
    this.taskService.addTask({
      title: this.enteredTitle(),
      summary: this.enteredSummary(),
      date: this.enteredDueDate(),
    }, this.userId());
    this.close.emit();
  }
}
