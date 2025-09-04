import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../services/user.service';
import { User } from '../../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load users.';
        console.error(err);
      }
    });
  }

  onRoleChange(user: User, event: any): void {
    const newRole = event.target.value;
    this.successMessage = null;
    this.errorMessage = null;

    this.userService.updateUserRole(user.id, newRole).subscribe({
      next: (response) => {
        // Update the role in the local array to reflect the change immediately
        const updatedUser = this.users.find(u => u.id === user.id);
        if (updatedUser) {
          updatedUser.role = newRole;
        }
        this.successMessage = response.msg;
      },
      error: (err) => {
        this.errorMessage = 'Failed to update user role.';
        console.error(err);
        // Optional: revert the dropdown if the API call fails
        event.target.value = user.role;
      }
    });
  }
}
