import { Component, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ArdiumSegmentModule } from '@ardium-pl/ui';
import {
    SegmentBasicExampleData,
    SegmentEventsExampleData,
    SegmentLayoutExampleData,
    SegmentMappingExampleData,
    SegmentMultiselectExampleData,
    SegmentTemplateExampleData,
} from '@examples';
import dedent from 'dedent';
import { ArticleSectionsModule } from 'src/app/components/article-sections/article-sections.module';
import { CodeExampleComponent } from 'src/app/components/code-example/code-example.component';
import { CodeComponent } from 'src/app/components/code/code.component';
import { HeadingsModule } from 'src/app/components/headings/headings.module';
import { KeyboardInteractionsComponent } from 'src/app/components/keyboard-interactions/keyboard-interactions.component';

@Component({
  selector: 'segment-page',
  standalone: true,
  imports: [
    ArticleSectionsModule,
    CodeExampleComponent,
    CodeComponent,
    HeadingsModule,
    KeyboardInteractionsComponent,
    ArdiumSegmentModule,
    RouterModule,
  ],
  templateUrl: './segment.page.html',
  styleUrl: './segment.page.scss',
  encapsulation: ViewEncapsulation.None,
})
export class SegmentPage {
  readonly SegmentBasicExampleData = SegmentBasicExampleData;
  readonly SegmentMappingExampleData = SegmentMappingExampleData;
  readonly SegmentMultiselectExampleData = SegmentMultiselectExampleData;
  readonly SegmentLayoutExampleData = SegmentLayoutExampleData;
  readonly SegmentTemplateExampleData = SegmentTemplateExampleData;
  readonly SegmentEventsExampleData = SegmentEventsExampleData;

  readonly stylePreviewOptions = ['One', 'Two', 'Three'];

  readonly providingDefaultValuesExampleCode = dedent`export const appConfig: ApplicationConfig = {
  providers: [
    provideSegmentDefaults({
      appearance: 'outlined',
      variant: 'rounded-connected',
      color: 'primary',
      align: 'center',
      compact: true,
      uniformWidths: true,
      itemsPerRow: 4,
    }),
  ],
};`;
}
