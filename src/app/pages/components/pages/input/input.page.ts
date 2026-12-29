import { Component, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ArdiumInputModule } from '@ardium-pl/ui';
import {
  InputBasicExampleData,
  InputFeaturesExampleData,
  InputTemplatesExampleData,
  InputTypesExampleData,
} from '@examples';
import { ArticleSectionsModule } from 'src/app/components/article-sections/article-sections.module';
import { CodeExampleComponent } from 'src/app/components/code-example/code-example.component';
import { CodeComponent } from 'src/app/components/code/code.component';
import { HeadingsModule } from 'src/app/components/headings/headings.module';

@Component({
  selector: 'input-page',
  standalone: true,
  imports: [
    CodeExampleComponent,
    CodeComponent,
    ArticleSectionsModule,
    HeadingsModule,
    ArdiumInputModule,
    RouterModule,
  ],
  templateUrl: './input.page.html',
  styleUrl: './input.page.scss',
  encapsulation: ViewEncapsulation.None,
})
export class InputPage {
  readonly InputBasicExampleData = InputBasicExampleData;
  readonly InputTypesExampleData = InputTypesExampleData;
  readonly InputFeaturesExampleData = InputFeaturesExampleData;
  readonly InputTemplatesExampleData = InputTemplatesExampleData;

  readonly providingDefaultValuesExampleCode = `export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideInputDefaults({
      appearance: 'outlined',
      variant: 'rounded',
      clearable: true,
    }),
  ],
};`;
}
