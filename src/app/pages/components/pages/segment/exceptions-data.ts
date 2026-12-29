import { SupportedLanguage } from 'src/app/components/code/code.types';
import { ExceptionsPageData } from 'src/app/components/exceptions-page/exceptions-page.types';

export const SegmentExceptionsData: ExceptionsPageData = {
  name: 'Segment',
  exceptions: [
    {
      name: 'ArdiumSegmentComponent',
      exceptions: [
        {
          code: 'ARD-FT1040a',
          exceptionText: "Cannot set <ard-segment>'s [itemsPerRow] to 0.",
          description: ['This fatal error is raised when <code>[itemsPerRow]</code> is set to zero.'],
          exampleResults: [{ code: `<ard-segment [options]="['A', 'B']" [itemsPerRow]="0" />`, codeLanguage: SupportedLanguage.HTML, result: "ARD-FT1040a: Cannot set <ard-segment>'s [itemsPerRow] to 0." }],
        },
        {
          code: 'ARD-FT1040b',
          exceptionText: 'Cannot set <ard-segment>\'s [itemsPerRow] to a negative value, got "<i>value</i>".',
          description: ['This fatal error is raised when <code>[itemsPerRow]</code> is negative.'],
          exampleResults: [{ code: `<ard-segment [options]="['A', 'B']" [itemsPerRow]="-2" />`, codeLanguage: SupportedLanguage.HTML, result: 'ARD-FT1040b: Cannot set <ard-segment>\'s [itemsPerRow] to a negative value, got "-2".' }],
        },
        {
          code: 'ARD-WA1040c',
          exceptionText: 'Cannot set <ard-segment>\'s [itemsPerRow] to a non-interger value, got "<i>value</i>". The value was rounded to "<i>rounded</i>".',
          description: [
            'This warning is raised when <code>[itemsPerRow]</code> is not an integer.',
            'The value is rounded to the nearest integer and never rounded to zero; a positive fractional value is also returned using ceiling behavior.',
          ],
          exampleResults: [{ code: `<ard-segment [options]="['A', 'B', 'C']" [itemsPerRow]="2.5" />`, codeLanguage: SupportedLanguage.HTML, result: 'ARD-WA1040c: Cannot set <ard-segment>\'s [itemsPerRow] to a non-interger value, got "2.5". The value was rounded to "3".' }],
        },
        {
          code: 'ARD-FT1040m',
          exceptionText: 'A multiselectable <ard-segment> expects its value to be an array, got "<i>value</i>".',
          description: ['A multiselectable Segment requires <code>[(value)]</code> to be an array.'],
          exampleResults: [{ code: `<ard-segment [options]="['A', 'B']" multiselectable [value]="'A'" />`, codeLanguage: SupportedLanguage.HTML, result: 'ARD-FT1040m: a multiselectable <ard-segment> expects its value to be an array, got "A".' }],
        },
        {
          code: 'ARD-FT1040s',
          exceptionText: 'A non-multiselectable <ard-segment> expects its value not to be an array.',
          description: ['A single-select Segment cannot use an array as its selected value unless object comparison behavior is configured correctly.'],
        },
        {
          code: 'ARD-FT1042',
          exceptionText: 'Setting object <i>value</i> as your value is not allowed unless [compareWith] is used.',
          description: ['Object values require <code>[compareWith]</code> unless primitive values are used.'],
          exampleResults: [{ code: `<ard-segment [options]="[{ id: 1, label: 'One' }]" valueFrom="id" [value]="{ id: 1 }" />`, codeLanguage: SupportedLanguage.HTML, result: 'ARD-FT1042: Setting object {"id":1} as your value is not allowed unless [compareWith] is used.' }],
        },
        {
          code: 'ARD-WA1043',
          exceptionText: 'Couldn\'t find an item with value <i>value</i>. Value will be ignored.',
          description: ['This warning is raised when a bound selected value does not exist in <code>[options]</code>. It is removed from the resulting value.'],
        },
      ],
    },
  ],
};
