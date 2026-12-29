import { Routes } from '@angular/router';
import { createPageRoute, createUnderConstruction } from 'src/app/utils/routes';
import { ButtonGroupApiData } from './pages/button-group/api-data';
import { ButtonGroupPage } from './pages/button-group/button-group.page';
import { ButtonGroupStylingData } from './pages/button-group/styling-data';
import { ButtonApiData } from './pages/button/api-data';
import { ButtonPage } from './pages/button/button.page';
import { ButtonStylingData } from './pages/button/styling-data';
import { CheckboxListApiData } from './pages/checkbox-list/api-data';
import { CheckboxListPage } from './pages/checkbox-list/checkbox-list.page';
import { CheckboxListExceptionsData } from './pages/checkbox-list/exceptions-data';
import { CheckboxListStylingData } from './pages/checkbox-list/styling-data';
import { CheckboxApiData } from './pages/checkbox/api-data';
import { CheckboxPage } from './pages/checkbox/checkbox.page';
import { CheckboxStylingData } from './pages/checkbox/styling-data';
import { DateInputApiData } from './pages/date-input/api-data';
import { DateInputPage } from './pages/date-input/date-input.page';
import { DateInputExceptionsData } from './pages/date-input/exceptions-data';
import { DateInputStylingData } from './pages/date-input/styling-data';
import { DialogApiData } from './pages/dialog/api-data';
import { DialogPage } from './pages/dialog/dialog.page';
import { DividerApiData } from './pages/divider/api-data';
import { DividerPage } from './pages/divider/divider.page';
import { DividerStylingData } from './pages/divider/styling-data';
import { FormFieldApiData } from './pages/form-field/api-data';
import { FormFieldExceptionsData } from './pages/form-field/exceptions-data';
import { FormFieldPage } from './pages/form-field/form-field.page';
import { FormFieldStylingData } from './pages/form-field/styling-data';
import { GridApiData } from './pages/grid/api-data';
import { GridPage } from './pages/grid/grid.page';
import { GridStylingData } from './pages/grid/styling-data';
import { ComponentsHomePage } from './pages/home/home.page';
import { IconButtonApiData } from './pages/icon-button/api-data';
import { IconButtonPage } from './pages/icon-button/icon-button.page';
import { IconButtonStylingData } from './pages/icon-button/styling-data';
import { InputApiData } from './pages/input/api-data';
import { InputExceptionsData } from './pages/input/exceptions-data';
import { InputPage } from './pages/input/input.page';
import { InputStylingData } from './pages/input/styling-data';
import { KbdApiData } from './pages/kbd/api-data';
import { KbdExceptionsData } from './pages/kbd/exceptions-data';
import { KbdPage } from './pages/kbd/kbd.page';
import { NumberInputApiData } from './pages/number-input/api-data';
import { NumberInputExceptionsData } from './pages/number-input/exceptions-data';
import { NumberInputPage } from './pages/number-input/number-input.page';
import { NumberInputStylingData } from './pages/number-input/styling-data';
import { ProgressBarApiData } from './pages/progress-bar/api-data';
import { ProgressBarExceptionsData } from './pages/progress-bar/exceptions-data';
import { ProgressBarPage } from './pages/progress-bar/progress-bar.page';
import { ProgressBarStylingData } from './pages/progress-bar/styling-data';
import { ProgressCircleApiData } from './pages/progress-circle/api-data';
import { ProgressCirclePage } from './pages/progress-circle/progress-circle.page';
import { ProgressCircleStylingData } from './pages/progress-circle/styling-data';
import { RadioApiData } from './pages/radio/api-data';
import { RadioPage } from './pages/radio/radio.page';
import { RadioStylingData } from './pages/radio/styling-data';
import { SegmentApiData } from './pages/segment/api-data';
import { SegmentExceptionsData } from './pages/segment/exceptions-data';
import { SegmentPage } from './pages/segment/segment.page';
import { SegmentStylingData } from './pages/segment/styling-data';
import { SelectApiData } from './pages/select/api-data';
import { SelectExceptionsData } from './pages/select/exceptions-data';
import { SelectPage } from './pages/select/select.page';
import { SelectStylingData } from './pages/select/styling-data';
import { SliderApiData } from './pages/slider/api-data';
import { SliderExceptionsData } from './pages/slider/exceptions-data';
import { SliderPage } from './pages/slider/slider.page';
import { SliderStylingData } from './pages/slider/styling-data';
import { SpinnerApiData } from './pages/spinner/api-data';
import { SpinnerPage } from './pages/spinner/spinner.page';
import { tabberApiData } from './pages/tabber/api-data';
import { tabberExceptionsData } from './pages/tabber/exceptions-data';
import { tabberStylingData } from './pages/tabber/styling-data';
import { TabberPage } from './pages/tabber/tabber.page';

export const componentRouteData = () => [
  createPageRoute(
    'kbd',
    'KBD',
    'Presents a keyboard key in an accessible way.',
    KbdPage,
    KbdApiData,
    KbdExceptionsData,
    undefined,
    'assets/kbd.png',
    'Data Display'
  ),
  createUnderConstruction(
    'badge',
    'Badge',
    'A small indicator that can be overlaid on another object.',
    'Data Display'
  ),
  createPageRoute(
    'button',
    'Button',
    'A set of buttons with a wide range of variants and styles.',
    ButtonPage,
    ButtonApiData,
    undefined,
    ButtonStylingData,
    'assets/button.png',
    'Buttons'
  ),
  createPageRoute(
    'button-group',
    'Button Group',
    'Groups related buttons together and applies shared styles and behavior.',
    ButtonGroupPage,
    ButtonGroupApiData,
    undefined,
    ButtonGroupStylingData,
    'assets/button-group.png',
    'Buttons'
  ),
  createUnderConstruction(
    'fab',
    'Floating Action Button',
    'Performs the primary or most common action on the screen.',
    'Buttons'
  ),
  createPageRoute(
    'icon-button',
    'Icon Button',
    'For creating clickable icons.',
    IconButtonPage,
    IconButtonApiData,
    undefined,
    IconButtonStylingData,
    'assets/icon-button.png',
    'Buttons'
  ),
  createUnderConstruction('card', 'Card', 'A styled container for pieces of itemized content.', 'Layout'),
  createPageRoute(
    'checkbox',
    'Checkbox',
    'Handles boolean input with an optional indeterminate mode.',
    CheckboxPage,
    CheckboxApiData,
    undefined,
    CheckboxStylingData,
    'assets/checkbox.png',
    'Form Elements'
  ),
  createPageRoute(
    'checkbox-list',
    'Checkbox List',
    'Allows the user to select multiple items from a list.',
    CheckboxListPage,
    CheckboxListApiData,
    CheckboxListExceptionsData,
    CheckboxListStylingData,
    undefined,
    'Form Elements'
  ),
  createUnderConstruction('chips', 'Chips', 'Presents a piece of text as a small, contained element.', 'Data Display'),
  createUnderConstruction(
    'color-display',
    'Color Display',
    'Presents a color code with a small preview.',
    'Data Display'
  ),
  createPageRoute(
    'dialogs',
    'Dialogs',
    'Configurable modal that displays dynamic content.',
    DialogPage,
    DialogApiData,
    undefined,
    undefined,
    'assets/dialog.png',
    'Popups'
  ),
  createPageRoute(
    'divider',
    'Divider',
    'A horizontal or vertical visual divider.',
    DividerPage,
    DividerApiData,
    undefined,
    DividerStylingData,
    'assets/divider.png',
    'Layout'
  ),
  createUnderConstruction('file-input', 'File Input', 'A form component for uploading files.', 'Form Elements'),
  createPageRoute(
    'form-field',
    'Form Field',
    'Places labels, hints, and errors around an input field.',
    FormFieldPage,
    FormFieldApiData,
    FormFieldExceptionsData,
    FormFieldStylingData,
    'assets/form-field.png',
    'Form Elements'
  ),
  createPageRoute(
    'grid',
    'Grid',
    'Responsive layout primitives for two-dimensional grids and one-dimensional stacks.',
    GridPage,
    GridApiData,
    undefined,
    GridStylingData,
    'assets/grid.png',
    'Layout'
  ),
  createUnderConstruction(
    'form-field-frame',
    'Form Field Frame',
    'Wraps input fields so they are displayed consistently.',
    'Form Elements'
  ),
  createUnderConstruction('icon', 'Icon', 'Renders a specified Material Icon.', 'Data Display'),
  createPageRoute(
    'input',
    'Input',
    'A basic text input field.',
    InputPage,
    InputApiData,
    InputExceptionsData,
    InputStylingData,
    undefined,
    'Form Elements'
  ),
  createUnderConstruction('autocomplete-input', 'Autocomplete Input', 'Text input with autocomplete and suggestion options.', 'Form Elements'),
  createPageRoute(
    'number-input',
    'Number Input',
    'Form field for inputing numbers in a handy way.',
    NumberInputPage,
    NumberInputApiData,
    NumberInputExceptionsData,
    NumberInputStylingData,
    'assets/number-input.png',
    'Form Elements'
  ),
  createUnderConstruction('hex-input', 'Hex Input', 'Text field for inputing hexadecimal strings.', 'Form Elements'),
  createPageRoute('date-input', 'Date Input', 'Text field and calendar combined into one.',
    DateInputPage,
    DateInputApiData,
    DateInputExceptionsData,
    DateInputStylingData,
    undefined,
    'Form Elements'
  ),
  createUnderConstruction('password-input', 'Password Input', 'Text field for inputing passwords.', 'Form Elements'),
  createPageRoute(
    'progress-bar',
    'Progress Bar',
    'A linear progress or state indicator.',
    ProgressBarPage,
    ProgressBarApiData,
    ProgressBarExceptionsData,
    ProgressBarStylingData,
    undefined,
    'Feedback'
  ),
  createPageRoute(
    'progress-circle',
    'Progress Circle',
    'A circular progress indicator.',
    ProgressCirclePage,
    ProgressCircleApiData,
    undefined,
    ProgressCircleStylingData,
    undefined,
    'Feedback'
  ),
  createPageRoute(
    'radio',
    'Radio Button',
    'Allows user to select one option from a group.',
    RadioPage,
    RadioApiData,
    undefined,
    RadioStylingData,
    undefined,
    'Form Elements'
  ),
  createPageRoute(
    'segment',
    'Segment',
    'A group of selectable options for single or multiple selection.',
    SegmentPage,
    SegmentApiData,
    SegmentExceptionsData,
    SegmentStylingData,
    undefined,
    'Form Elements'
  ),
  createPageRoute(
    'select',
    'Select',
    'Allows user to select one or more options using a dropdown.',
    SelectPage,
    SelectApiData,
    SelectExceptionsData,
    SelectStylingData,
    undefined,
    'Form Elements'
  ),
  createUnderConstruction(
    'slide-toggle',
    'Slide Toggle',
    'Captures boolean values as a clickable switch.',
    'Form Elements'
  ),
  createPageRoute(
    'slider',
    'Slider',
    'Allows user to input a value by dragging along a slider.',
    SliderPage,
    SliderApiData,
    SliderExceptionsData,
    SliderStylingData,
    'assets/slider.png',
    'Form Elements'
  ),
  createUnderConstruction('snackbar', 'Snackbar', 'Displays short messages as uninvasive alerts.', 'Popups'),
  createPageRoute(
    'spinner',
    'Spinner',
    'Represents loading activity.',
    SpinnerPage,
    SpinnerApiData,
    undefined,
    undefined,
    'assets/spinner.png',
    'Feedback'
  ),
  createUnderConstruction('star', 'Star', 'Shows a star icon in one of three states', 'Stars'),
  createUnderConstruction('rating-display', 'Rating Display', 'Shows ratings as an array of star icons.', 'Stars'),
  createUnderConstruction(
    'star-button',
    'Star Button',
    'Clickable button with a star icon for inputing ratings.',
    'Stars'
  ),
  createUnderConstruction('rating-input', 'Rating Input', 'For inputting ratings in stars', 'Stars'),
  createUnderConstruction(
    'statebox',
    'Statebox',
    'Extension of a checkbox that allows custom states and values.',
    'Form Elements'
  ),
  createUnderConstruction(
    'text-list',
    'Text List',
    'Concatenates strings into text-based inline lists.',
    'Data Display'
  ),
  createPageRoute(
    'tabber',
    'Tabber',
    'Switches between multiple content tabs.',
    TabberPage,
    tabberApiData,
    tabberExceptionsData,
    tabberStylingData,
    'assets/tabber.png',
    'Layout'
  ),
  createUnderConstruction('table', 'Table', 'Shows data in an organized way.', 'Data Display'),
];

export const COMPONENT_ROUTES: Routes = [
  { path: '', component: ComponentsHomePage, title: 'UI Components :: Ardium UI Docs' },
  ...componentRouteData().map(v => ({ ...v, title: `${v.name} :: Ardium UI Docs` })),
];
