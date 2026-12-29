import { Component, signal } from '@angular/core';
import { ArdiumCheckboxListModule } from '@ardium-pl/ui';

@Component({
  selector: 'checkbox-list-templates-example',
  templateUrl: './checkbox-list-templates-example.html',
  styleUrl: './checkbox-list-templates-example.scss',
  standalone: true,
  imports: [ArdiumCheckboxListModule],
})
export class CheckboxListTemplatesExample {
  readonly tasks = [
    { value: 'design', label: 'Design review' },
    { value: 'docs', label: 'Docs update' },
    { value: 'release', label: 'Release checklist' },
  ];

  readonly selected = signal<string[]>(['design']);
}
