import { Component, signal } from '@angular/core';
import { InputComponent } from './components/input-component/input-component';

@Component({
  selector: 'app-root',
  imports: [InputComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('TO-DO_LIST');
}
