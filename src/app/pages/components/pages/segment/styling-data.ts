import { StylingPageData } from 'src/app/components/styling-page';

export const SegmentStylingData: StylingPageData = {
  name: 'Segment',
  variables: [
    { name: '--ard-segment-margin', description: 'Outer margin around the Segment host.', default: '0' },
    { name: '--ard-segment-padding', description: 'Inner padding around Segment rows and options.', default: '0.15rem' },
    { name: '--ard-segment-option-gap', description: 'Gap between Segment options and rows.', inheritsFrom: '--ard-segment-padding', default: '0.15rem' },
    { name: '--ard-segment-font-family', description: 'Font family used by Segment.', inheritsFrom: '--ard-font-family', default: 'system font' },
    { name: '--ard-segment-font-size', description: 'Font size of Segment options.', default: '0.875rem' },
    { name: '--ard-segment-font-size-compact', description: 'Font size of Segment options in compact mode.', default: '0.75rem' },
    { name: '--ard-segment-rounded-border-radius', description: 'Border radius used by rounded and pill variants.', default: '0.5rem' },
    { name: '--ard-segment-row-height', description: 'Height of a normal Segment row.', default: '2.42em' },
    { name: '--ard-segment-row-height-compact', description: 'Height of a Segment row in compact mode.', default: '1.85em' },
    { name: '--ard-segment-option-padding', description: 'Horizontal padding inside each Segment option.', default: '0 1em' },
    { name: '--ard-segment-option-padding-compact', description: 'Horizontal padding inside a compact Segment option.', default: '0 0.5em' },
    { name: '--ard-segment-option-disabled-opacity', description: 'Opacity of disabled Segment options.', default: '50%' },
    { name: '--ard-segment-option-highlighted-bg-opacity', description: 'Highlight overlay opacity for normal appearance modes.', default: '4%' },
    { name: '--ard-segment-option-highlighted-filled-bg-opacity', description: 'Highlight overlay opacity for filled appearance modes.', default: '16%' },
    { name: '--ard-segment-option-highlighted-keyboard-bg-opacity', description: 'Keyboard-highlight overlay opacity.', default: '28%' },
    { name: '--ard-segment-option-active-bg-opacity', description: 'Active option overlay opacity.', default: '12%' },
    { name: '--ard-segment-option-active-keyboard-bg-opacity', description: 'Keyboard-active option overlay opacity.', default: '34%' },
    { name: '--ard-segment-option-selected-bg-opacity', description: 'Selected option background opacity.', default: '16%' },
    { name: '--ard-segment-border-color', description: 'Border color of outlined Segment variants.', inheritsFrom: '--ard-border-light', default: 'theme detail color' },
    { name: '--ard-segment-readonly-cursor', description: 'Cursor used when Segment is readonly.', inheritsFrom: '--ard-readonly-cursor', default: 'default' },
  ],
};
