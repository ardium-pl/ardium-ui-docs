import { Component, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ArdiumSelectModule } from '@ardium-pl/ui';
import {
  SelectAddCustomBooleanExampleData,
  SelectAddCustomFunctionExampleData,
  SelectBasicExampleData,
  SelectColorTemplatesExampleData,
  SelectComponentsExampleData,
  SelectCustomDropdownArrowExampleData,
  SelectEmittedEventsExampleData,
  SelectGroupingOptionsExampleData,
  SelectMultiselectExampleData,
  SelectPrefixSuffixExampleData,
  SelectPrimitivesExampleData,
  SelectSearchExampleData,
  SelectValueMappingExampleData,
} from '@examples';
import dedent from 'dedent';
import { ArticleSectionsModule } from 'src/app/components/article-sections/article-sections.module';
import { CodeExampleComponent } from 'src/app/components/code-example/code-example.component';
import { CodeComponent } from 'src/app/components/code/code.component';
import { HeadingsModule } from 'src/app/components/headings/headings.module';
import { KeyboardInteractionsComponent } from 'src/app/components/keyboard-interactions/keyboard-interactions.component';

@Component({
  selector: 'select-page',
  standalone: true,
  imports: [
    CodeExampleComponent,
    CodeComponent,
    ArticleSectionsModule,
    HeadingsModule,
    ArdiumSelectModule,
    RouterModule,
    KeyboardInteractionsComponent,
  ],
  templateUrl: './select.page.html',
  styleUrl: './select.page.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SelectPage {
  readonly SelectBasicExampleData = SelectBasicExampleData;
  readonly SelectValueMappingExampleData = SelectValueMappingExampleData;
  readonly SelectSearchExampleData = SelectSearchExampleData;
  readonly SelectMultiselectExampleData = SelectMultiselectExampleData;
  readonly SelectAddCustomBooleanExampleData = SelectAddCustomBooleanExampleData;
  readonly SelectAddCustomFunctionExampleData = SelectAddCustomFunctionExampleData;
  readonly SelectEmittedEventsExampleData = SelectEmittedEventsExampleData;
  readonly SelectGroupingOptionsExampleData = SelectGroupingOptionsExampleData;
  readonly SelectColorTemplatesExampleData = SelectColorTemplatesExampleData;
  readonly SelectPrefixSuffixExampleData = SelectPrefixSuffixExampleData;
  readonly SelectCustomDropdownArrowExampleData = SelectCustomDropdownArrowExampleData;
  readonly SelectComponentsExampleData = SelectComponentsExampleData;
  readonly SelectPrimitivesExampleData = SelectPrimitivesExampleData;

  readonly stylePreviewOptions = [
    { value: 'alpha', label: 'Alpha' },
    { value: 'beta', label: 'Beta' },
    { value: 'gamma', label: 'Gamma' },
  ];

  readonly compareWithExampleCode = dedent`type User = { id: string, name: string, role: string };

    const users: { data: User }[] = [
      { data: { id: 'u-1', name: 'Alice', role: 'admin' } },
      { data: { id: 'u-2', name: 'Bob', role: 'user' } },
    ];

    selectedUsers = signal<User[]>([{ id: 'u-1', name: 'Alice', role: 'admin' }]);

    compareUsers = (value: User, optionValue: User) => value.id === optionValue.id;`;

  readonly compareWithTemplateExampleCode = `<ard-select\n  [options]="users"\n  labelFrom="name"\n  [compareWith]="compareUsers"\n  multiselectable\n  [(value)]="selectedUsers"\n/>`;

  readonly providingDefaultValuesExampleCode = dedent`
    export const appConfig: ApplicationConfig = {
      providers: [
        // ... other providers
        provideSelectDefaults({
          appearance: 'outlined',
          variant: 'rounded',
          searchable: true,
          clearable: true,
          maxLength: 5,
          searchFn: ArdSearchFunction.byLabel,
        }),
      ],
    };`;
}
