import { Component, signal } from '@angular/core';
import { ArdiumSelectModule } from '@ardium-pl/ui';
import { of } from 'rxjs';

@Component({
  selector: 'select-add-custom-function-example',
  templateUrl: './select-add-custom-function-example.html',
  styleUrl: './select-add-custom-function-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
})
export class SelectAddCustomFunctionExample {
  readonly owners = [
    { id: 'u_01', name: 'Alice Johnson' },
    { id: 'u_02', name: 'Bob Martin' },
    { id: 'u_03', name: 'Carla Gomez' },
  ];

  readonly selectedOwner = signal('u_01');

  readonly createOwner = (term: string) => {
    const normalized = term.trim();
    return of({
      id: `custom_${normalized.toLowerCase().replace(/\s+/g, '_')}`,
      name: `${normalized} (custom)`,
    });
  };
}