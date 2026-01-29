"use client";

import { FC, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectSchema, ProjectFormValues } from "~/schema/project.schema";
import { FieldGroup, Field, FieldLabel, FieldError } from "~/components/ui/field";
import FormField from "~/components/shared/FormField";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Badge } from "~/components/ui/badge";
import { Loader2, X, Plus, Trash2 } from "lucide-react";

interface ProjectFormProps {
  initialValues?: ProjectFormValues;
  onSubmit: (values: ProjectFormValues) => Promise<void>;
  isLoading: boolean;
}

const ProjectForm: FC<ProjectFormProps> = ({ initialValues, onSubmit, isLoading }) => {
  const [techInput, setTechInput] = useState("");
  const [featureInput, setFeatureInput] = useState("");

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: initialValues || {
      title: "",
      description: "",
      technologies: [],
      features: [],
      aboutProject: "",
      role: "",
      date: new Date().toISOString().split('T')[0],
      images: [],
      coverIndex: 0,
    },
  });

  const { fields: imageFields, append: appendImage, remove: removeImage } = useFieldArray({
    control: form.control,
    name: "images"
  });

  const technologies = form.watch("technologies");
  const features = form.watch("features");

  const addItem = (
    value: string,
    setter: (v: string) => void,
    currentItems: string[],
    fieldName: "technologies" | "features"
  ) => {
    const trimmed = value.trim();
    if (trimmed && !currentItems.includes(trimmed)) {
      form.setValue(fieldName, [...currentItems, trimmed]);
      setter("");
    }
  };

  return (
    <div className="max-w-4xl pb-20">
      <form id="project-form" onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          <div className="grid md:grid-cols-2 gap-4">
            <FormField control={form.control} name="title" label="Title" />
            <FormField control={form.control} name="date" label="Date" type="date" />
          </div>

          <FormField control={form.control} name="description" label="Short Description" as="textarea" />
          <FormField control={form.control} name="aboutProject" label="About Project" as="textarea" />
          <FormField control={form.control} name="role" label="Role" />

          <Field data-invalid={!!form.formState.errors.technologies}>
            <FieldLabel>Technologies</FieldLabel>
            <div className="flex flex-wrap gap-2 mb-2">
              {technologies.map((t) => (
                <Badge key={t} variant="secondary" className="gap-1">
                  {t} <X size={14} className="cursor-pointer" onClick={() => form.setValue("technologies", technologies.filter(i => i !== t))} />
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                value={techInput}
                onChange={e => setTechInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addItem(techInput, setTechInput, technologies, "technologies"))}
              />
              <Button type="button" onClick={() => addItem(techInput, setTechInput, technologies, "technologies")}>Add</Button>
            </div>
            <FieldError errors={[form.formState.errors.technologies]} />
          </Field>

          <Field data-invalid={!!form.formState.errors.features}>
            <FieldLabel>Features</FieldLabel>
            <ul className="space-y-2 mb-2">
              {features.map((f, idx) => (
                <li key={idx} className="flex items-center justify-between bg-muted p-2 rounded text-sm">
                  {f}
                  <Trash2 size={16} className="cursor-pointer text-destructive" onClick={() => form.setValue("features", features.filter((_, i) => i !== idx))} />
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <Input
                value={featureInput}
                onChange={e => setFeatureInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addItem(featureInput, setFeatureInput, features, "features"))}
              />
              <Button type="button" onClick={() => addItem(featureInput, setFeatureInput, features, "features")}>Add</Button>
            </div>
          </Field>

          <div className="grid md:grid-cols-2 gap-4">
            <FormField control={form.control} name="liveUrl" label="Live URL" />
            <FormField control={form.control} name="githubUrl" label="GitHub URL" />
          </div>

          <Field>
            <FieldLabel>Images</FieldLabel>
            <div className="space-y-4">
              {imageFields.map((field, index) => (
                <div key={field.id} className="flex gap-4 items-end border p-3 rounded">
                  <div className="flex-1 space-y-4">
                    <FormField control={form.control} name={`images.${index}.url`} label="Image URL" />
                    <FormField control={form.control} name={`images.${index}.alt`} label="Alt Text" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button
                      type="button"
                      variant={form.watch("coverIndex") === index ? "default" : "outline"}
                      onClick={() => form.setValue("coverIndex", index)}
                    >
                      {form.watch("coverIndex") === index ? "Cover" : "Set Cover"}
                    </Button>
                    <Button type="button" variant="destructive" size="icon" onClick={() => removeImage(index)}>
                      <Trash2 size={18} />
                    </Button>
                  </div>
                </div>
              ))}
              <Button type="button" variant="outline" className="w-full" onClick={() => appendImage({ url: "", alt: "" })}>
                <Plus size={18} className="mr-2" /> Add Image Link
              </Button>
            </div>
            <FieldError errors={[form.formState.errors.images]} />
          </Field>
        </FieldGroup>
      </form>

      <Button
        type="submit"
        form="project-form"
        className="shadow-lg mt-10"
        disabled={isLoading}
        size="lg"
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {initialValues ? "Update Project" : "Create Project"}
      </Button>
    </div>
  );
};

export default ProjectForm;