import { Component, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ArdiumRadioModule } from '@ardium-pl/ui';
import { RadioBasicExampleData, RadioStatesExampleData } from '@examples';
import { ArticleSectionsModule } from 'src/app/components/article-sections/article-sections.module';
import { CodeExampleComponent } from 'src/app/components/code-example/code-example.component';
import { CodeComponent } from 'src/app/components/code/code.component';
import { HeadingsModule } from 'src/app/components/headings/headings.module';

@Component({
  selector: 'radio-page',
  standalone: true,
  imports: [
    CodeExampleComponent,
    CodeComponent,
    ArticleSectionsModule,
    HeadingsModule,
    ArdiumRadioModule,
    RouterModule,
  ],
  templateUrl: './radio.page.html',
  styleUrl: './radio.page.scss',
  encapsulation: ViewEncapsulation.None,
})
export class RadioPage {
  readonly RadioBasicExampleData = RadioBasicExampleData;
  readonly RadioStatesExampleData = RadioStatesExampleData;

  readonly providingDefaultValuesExampleCode = `export const appConfig: ApplicationConfig = {
  providers: [
    // ... other providers
    provideRadioDefaults({ color: 'secondary' }),
  ],
};`;
}
