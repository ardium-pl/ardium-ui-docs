import { Component, signal } from '@angular/core';
import { ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-multiselect-example',
  templateUrl: './select-multiselect-example.html',
  styleUrl: './select-multiselect-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
})
export class SelectMultiselectExample {
  readonly tags = [
    { id: 'api', label: 'API' },
    { id: 'docs', label: 'Documentation' },
    { id: 'ux', label: 'UX' },
    { id: 'qa', label: 'QA' },
    { id: 'infra', label: 'Infrastructure' },
    { id: 'security', label: 'Security' },
    { id: 'mobile', label: 'Mobile' },
  ];

  readonly selectedTags = signal<string[]>(['api', 'docs']);
}