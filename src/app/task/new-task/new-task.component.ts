import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NewTaskData, Task } from '../task.model';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css'
})
export class NewTaskComponent {
  stopAddingNewTask = output();
  enteredTitle = signal('');
  enteredSummary = signal('');
  enteredDueDate = signal('');
  add = output<NewTaskData>();
  

  onStopAddingNewTask() {
    this.stopAddingNewTask.emit();
  }

  onSubmit() {
    this.add.emit({
      title: this.enteredTitle(),
      summary: this.enteredSummary(),
      date: this.enteredDueDate(),
    })
  }
}
