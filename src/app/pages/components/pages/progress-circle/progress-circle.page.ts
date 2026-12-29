import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ArdiumProgressCircleModule } from '@ardium-pl/ui';
import {
    ProgressCircleBasicExampleData,
    ProgressCircleValueTemplateExampleData,
} from '@examples';
import { ArticleSectionsModule } from 'src/app/components/article-sections/article-sections.module';
import { CodeExampleComponent } from 'src/app/components/code-example/code-example.component';
import { CodeComponent } from 'src/app/components/code/code.component';
import { HeadingsModule } from 'src/app/components/headings/headings.module';

@Component({
  selector: 'progress-circle-page',
  standalone: true,
  imports: [
    CodeExampleComponent,
    CodeComponent,
    ArticleSectionsModule,
    HeadingsModule,
    ArdiumProgressCircleModule,
    RouterModule,
  ],
  templateUrl: './progress-circle.page.html',
  styleUrl: './progress-circle.page.scss',
})
export class ProgressCirclePage {
  readonly ProgressCircleBasicExampleData = ProgressCircleBasicExampleData;
  readonly ProgressCircleValueTemplateExampleData = ProgressCircleValueTemplateExampleData;

  readonly providingDefaultValuesExampleCode = `export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideProgressCircleDefaults({
      color: 'success',
      variant: 'ring',
      appearance: 'transparent',
      max: 100,
    }),
  ],
};`;
}
