import { Textarea, TextInput } from "@mantine/core";

/**
 * Contact Fields
 *
 * This constant defines an array of form fields used in the contact form.
 * Each field specifies the type of input element, a placeholder, and optional additional properties.
 *
 * @constant
 * @type {Array<{ element: React.ElementType, placeholder: string, props?: object }>}
 * @property {React.ElementType} element - The React component representing the input field.
 * @property {string} placeholder - The placeholder text for the input field.
 * @property {object} [props] - Optional additional properties for the input field.
 */
export const CONTACT_FIELDS = [
  {
    element: TextInput, // Text input field for the name
    placeholder: "name",
  },
  {
    element: TextInput, // Text input field for the email
    placeholder: "mail",
  },
  {
    element: Textarea, // Textarea field for the comment
    placeholder: "comment",
    props: {
      minRows: 5, // Minimum number of rows for the textarea
      autosize: true, // Enables automatic resizing of the textarea
    },
  },
];
