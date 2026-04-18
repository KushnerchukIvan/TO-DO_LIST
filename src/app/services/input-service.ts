import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Priority, Task } from '../interfaces/task';
import { of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root' 
})
export class InputService {
  private http = inject(HttpClient);
  private apiUrl = 'https://jsonplaceholder.typicode.com/todos';
  private readonly STORAGE_KEY = 'my_todo_tasks';

  tasks: Task[] = [];

  saveToStorage() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.tasks));
  }

  loadTasks() {
    const savedTasks = localStorage.getItem(this.STORAGE_KEY);

    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    } else {
      this.http.get<any[]>(`${this.apiUrl}?_limit=5`).subscribe(data => {
        this.tasks = data.map(t => ({
          ...t,
          priority: 'medium' as Priority
        }));
        this.saveToStorage(); 
      });
    }
  }

 addTask(title: string, priority: Priority) {
    const newTask = { title, completed: false, priority, userId: 1 };
    return this.http.post<Task>(this.apiUrl, newTask).pipe(
      tap(() => {})
    );
  }

  updateTask(task: Task) {
    this.saveToStorage(); 
    this.http.put(`${this.apiUrl}/${task.id}`, task).subscribe();
  }

  toggleTask(task: Task) {
    task.completed = !task.completed;
    this.saveToStorage(); 
    this.http.patch(`${this.apiUrl}/${task.id}`, { completed: task.completed }).subscribe();
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveToStorage(); 
    this.http.delete(`${this.apiUrl}/${id}`).subscribe();
  }
}
