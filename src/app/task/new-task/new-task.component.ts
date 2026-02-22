import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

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
  

  onStopAddingNewTask() {
    this.stopAddingNewTask.emit();
  }
}
