import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header";
import { UserComponent } from "./user/user.component";
import { DUMMY_USERS } from './dummy-users';
import { TaskComponent } from "./task/task.component";
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserComponent, TaskComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
  selecteduser = DUMMY_USERS[0];

  onSelectUser(id: string) {
    this.selecteduser = DUMMY_USERS.find((user) => user.id === id)!;
  }
}
