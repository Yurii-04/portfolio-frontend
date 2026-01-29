import {Control, Controller, FieldValues, Path} from "react-hook-form";
import {Field, FieldError, FieldLabel} from "~/components/ui/field";
import {Input} from "~/components/ui/input";
import {Textarea} from "~/components/ui/textarea";

interface FormFieldProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  placeholder?: string;
  control: Control<T>;
  type?: string;
  as?: 'input' | 'textarea';
}

const FormField = <T extends FieldValues>(
  {
    name,
    label,
    placeholder,
    control,
    type = "text",
    as = "input",
  }: FormFieldProps<T>
) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({field, fieldState}) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={String(name)}>
            {label}
          </FieldLabel>

          {as === "textarea" ? (
            <Textarea
              {...field}
              id={String(name)}
              placeholder={placeholder}
              aria-invalid={fieldState.invalid}
            />
          ) : (
            <Input
              {...field}
              type={type}
              id={String(name)}
              placeholder={placeholder}
              aria-invalid={fieldState.invalid}
            />
          )}

          {fieldState.invalid && <FieldError errors={[fieldState.error]}/>}
        </Field>
      )}
    />
  );
};

export default FormField;