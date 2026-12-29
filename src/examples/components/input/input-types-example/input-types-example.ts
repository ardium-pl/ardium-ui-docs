import { Component } from '@angular/core';
import { ArdiumInputModule } from '@ardium-pl/ui';

@Component({
  selector: 'input-types-example',
  templateUrl: './input-types-example.html',
  styleUrl: './input-types-example.scss',
  standalone: true,
  imports: [ArdiumInputModule],
})
export class InputTypesExample {}
