import { Component, computed, EventEmitter, Input, input, Output, output} from '@angular/core';
import { User } from './user.model';



@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  user = input.required<User>();
  selected = input.required<boolean>();
  imagePath = computed(() => 'assets/users/' + this.user().avatar)
  select = output<string>();

  onSelectUser() {
    this.select.emit(this.user().id);
  }
}
