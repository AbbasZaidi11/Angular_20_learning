import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './signal.html',
  styleUrls: ['./signal.css'],
})
export class Signal {
  // plain property (static)
  title = 'signal works!';

  // signals (reactive state)
  angularVersion = signal<string>('20');
  courseDuration = signal<string>('2 months');

  // array and object signals
  cityList = signal<string[]>(['Pune', 'Mumbai']);
  student = signal<{ name: string; city: string }>({
    name: 'AAA',
    city: 'Pune',
  });

  // computed derived value: automatically recalculates when cityList changes
  cityCount = computed(() => this.cityList().length);

  // ---- actions / mutators ----
  changeDuration(): void {
    // replace the value
    this.courseDuration.set('3 months');
  }

  addCity(city: string): void {
    // append one city immutably
    this.cityList.update((cities) => [...cities, city]);
  }

  changeCity(city: string): void {
    // update nested object immutably
    this.student.update((s) => ({ ...s, city }));
  }

  removeCity(index: number): void {
    this.cityList.update((cities) => cities.filter((_, i) => i !== index));
  }
}
