import { Component, signal } from '@angular/core';
import {
    ArdiumSelectModule,
    ArdSelectDropdownArrowComponent,
    provideSelectDefaults,
} from '@ardium-pl/ui';

@Component({
  selector: 'select-default-dropdown-arrow',
  templateUrl: './select-default-dropdown-arrow.component.html',
  styleUrl: './select-default-dropdown-arrow.component.scss',
  standalone: true,
})
export class SelectDefaultDropdownArrowComponent implements ArdSelectDropdownArrowComponent {}

@Component({
  selector: 'select-custom-dropdown-arrow-example',
  templateUrl: './select-custom-dropdown-arrow-example.html',
  styleUrl: './select-custom-dropdown-arrow-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule],
  providers: [
    provideSelectDefaults({
      DropdownArrowComponent: SelectDefaultDropdownArrowComponent,
    }),
  ],
})
export class SelectCustomDropdownArrowExample {
  readonly deployments = [
    { value: 'production', label: 'Production' },
    { value: 'staging', label: 'Staging' },
    { value: 'development', label: 'Development' },
  ];

  readonly selectedDeployment = signal('staging');
}
