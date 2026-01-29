'use client'

import {useForm} from "react-hook-form";
import {type ContactForm, contactFormSchema} from "~/schema/contact-form.schema";
import {zodResolver} from "@hookform/resolvers/zod";
import {FieldGroup} from "~/components/ui/field";
import FormField from "~/components/shared/FormField";
import {Button} from "~/components/ui/button";
import {useState} from "react";
import {toast} from "sonner";
import {contactApi} from "~/services/contact.api";
import {Loader2} from "lucide-react";

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const form = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: ''
    },
  })

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true);

    const { error } = await contactApi.sendMessage(data);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Message sent successfully!");
      form.reset();
    }

    setIsSubmitting(false);
  }

  return (
    <div>
      <form id='contact-form' onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          <FormField
            control={form.control}
            name="name"
            label="Name"
            placeholder="John Doe"
          />
          <FormField
            control={form.control}
            name="email"
            label="Email"
            placeholder="example@gmail.com"
            type="email"
          />
          <FormField
            control={form.control}
            name="message"
            label="Message"
            placeholder="Your message..."
            as="textarea"
          />
        </FieldGroup>
      </form>
      <Button
        type="submit"
        form='contact-form'
        className="w-full mt-10 cursor-pointer"
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {isSubmitting ? "Sending..." : "Send message"}
      </Button>
    </div>
  );
};

export default ContactForm;