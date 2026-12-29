import { Component, signal } from '@angular/core';
import { ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-add-custom-boolean-example',
  templateUrl: './select-add-custom-boolean-example.html',
  styleUrl: './select-add-custom-boolean-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
})
export class SelectAddCustomBooleanExample {
  readonly technologies = [
    { value: 'typescript', label: 'TypeScript' },
    { value: 'angular', label: 'Angular' },
    { value: 'rxjs', label: 'RxJS' },
  ];

  readonly selectedTechnology = signal('angular');
}