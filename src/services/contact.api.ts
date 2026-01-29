import { ContactForm } from "~/schema/contact-form.schema";
import {safeFetch} from "~/lib/api";

class ContactApi {
  async sendMessage(payload: ContactForm) {
    return safeFetch(() =>
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/contacts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })
    );
  }
}

export const contactApi = new ContactApi();