import { Component, computed, signal } from '@angular/core';
import {
  ArdSearchFunction,
  ArdiumCheckboxModule,
  ArdiumRadioModule,
  ArdiumSelectModule,
} from '@ardium-pl/ui';

type SearchMode = 'default' | 'labelAndValue' | 'custom';

@Component({
  selector: 'select-search-example',
  templateUrl: './select-search-example.html',
  styleUrl: './select-search-example.scss',
  standalone: true,
  imports: [ArdiumSelectModule, ArdiumCheckboxModule, ArdiumRadioModule],
})
export class SelectSearchExample {
  readonly options = [
    { value: 'WAW', label: 'Warsaw' },
    { value: 'KRK', label: 'Krakow' },
    { value: 'GDN', label: 'Gdansk' },
    { value: 'POZ', label: 'Poznan' },
    { value: 'KTW', label: 'Katowice' },
    { value: 'WRO', label: 'Wroclaw' },
  ];

  readonly selectedCity = signal('WAW');
  readonly searchMode = signal<SearchMode>('default');

  readonly selectedSearchFn = computed(() => {
    const mode = this.searchMode();
    if (mode === 'labelAndValue') {
      return ArdSearchFunction.byLabelAndValue;
    }

    if (mode === 'custom') {
      return (searchTerm: string, item: any): [boolean, boolean] => {
        const term = searchTerm.trim().toLocaleLowerCase();
        if (!term) {
          return [true, false];
        }

        const label = item.label.toLocaleLowerCase();

        const match = label.startsWith(term);
        const exact = label === term;
        return [match, exact];
      };
    }

    return ArdSearchFunction.byLabel;
  });
}