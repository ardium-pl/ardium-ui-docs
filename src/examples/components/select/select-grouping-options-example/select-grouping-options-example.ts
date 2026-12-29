import { Component, signal } from '@angular/core';
import { ArdiumCheckboxModule, ArdiumSelectModule } from '@ardium-pl/ui';

@Component({
  selector: 'select-grouping-options-example',
  templateUrl: './select-grouping-options-example.html',
  styleUrl: './select-grouping-options-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule, ArdiumCheckboxModule],
})
export class SelectGroupingOptionsExample {
  readonly noGroupActions = signal(false);
  readonly selectedUsers = signal<string[]>(['u_2']);

  readonly users = [
    { id: 'u_1', name: 'Alice', team: 'Engineering', teamDisabled: false },
    { id: 'u_2', name: 'Bob', team: 'Engineering', teamDisabled: false },
    { id: 'u_3', name: 'Carla', team: 'Design', teamDisabled: false },
    { id: 'u_4', name: 'David', team: 'Design', teamDisabled: false },
    { id: 'u_5', name: 'Eve', team: 'Operations', teamDisabled: true },
  ];
}