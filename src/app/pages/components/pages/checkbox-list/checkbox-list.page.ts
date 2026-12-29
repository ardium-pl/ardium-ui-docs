import { Component, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ArdiumCheckboxListModule } from '@ardium-pl/ui';
import {
    CheckboxListBasicExampleData,
    CheckboxListTemplatesExampleData,
    CheckboxListValueFromExampleData,
} from '@examples';
import { ArticleSectionsModule } from 'src/app/components/article-sections/article-sections.module';
import { CodeExampleComponent } from 'src/app/components/code-example/code-example.component';
import { CodeComponent } from 'src/app/components/code/code.component';
import { HeadingsModule } from 'src/app/components/headings/headings.module';

@Component({
  selector: 'checkbox-list-page',
  standalone: true,
  imports: [
    CodeExampleComponent,
    CodeComponent,
    ArticleSectionsModule,
    HeadingsModule,
    ArdiumCheckboxListModule,
    RouterModule,
  ],
  templateUrl: './checkbox-list.page.html',
  styleUrl: './checkbox-list.page.scss',
  encapsulation: ViewEncapsulation.None,
})
export class CheckboxListPage {
  readonly CheckboxListBasicExampleData = CheckboxListBasicExampleData;
  readonly CheckboxListValueFromExampleData = CheckboxListValueFromExampleData;
  readonly CheckboxListTemplatesExampleData = CheckboxListTemplatesExampleData;

  readonly singlePreviewOptions = [{ value: 'sample', label: 'Sample option' }];
  readonly alignPreviewOptions = [
    { value: 'alpha', label: 'Alpha option' },
    { value: 'beta', label: 'Beta option' },
  ];

  readonly providingDefaultValuesExampleCode = `export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideCheckboxListDefaults({
      color: 'secondary',
      align: 'left-split',
      compact: true,
      maxLength: 4,
    }),
  ],
};`;
}
