import { Component, ElementRef, ViewChild, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Priority, Task } from '../../interfaces/task';
import { HttpClient } from '@angular/common/http';
import { InputService } from '../../services/input-service';

@Component({
  selector: 'app-input-component',
  imports: [],
  templateUrl: './input-component.html',
  styleUrl: './input-component.scss',
})
export class InputComponent implements OnInit{
  public inputService = inject(InputService);
  private cdr = inject(ChangeDetectorRef);

  filter: 'all' | 'completed' | 'active' = 'all';
  editingTaskId: number | null = null;

  @ViewChild('input') inputRef!: ElementRef<HTMLInputElement>;
  @ViewChild('prioritySelect') priorityRef!: ElementRef<HTMLSelectElement>;

  private http = inject(HttpClient);

  ngOnInit(){
    this.inputService.loadTasks();
  }

 get filteredTasks() {
    let list = [...this.inputService.tasks];

    if (this.filter === 'completed') list = list.filter(t => t.completed);
    if (this.filter === 'active') list = list.filter(t => !t.completed);

    const weights = { high: 3, medium: 2, low: 1 };
    return list.sort((a, b) => weights[b.priority] - weights[a.priority]);
  }

  onSubmit(event: Event) {
    event.preventDefault();
    const title = this.inputRef.nativeElement.value.trim();
    const priority = this.priorityRef.nativeElement.value as Priority;

    if (title) {
      this.inputService.addTask(title, priority).subscribe(createdTask => {
        createdTask.id = Date.now(); 
        this.inputService.tasks = [...this.inputService.tasks, { ...createdTask, priority }];
        this.inputService.saveToStorage();
        this.inputRef.nativeElement.value = '';
        this.cdr.detectChanges(); 
      });
    }
  }

  startEdit(task: Task) {
    this.editingTaskId = task.id;
  }

  saveEdit(task: Task, newTitle: string) {
    task.title = newTitle;
    this.editingTaskId = null;
    this.inputService.updateTask(task);
    this.cdr.detectChanges();
  }
}
