import * as z from "zod";

export const createContactSchema = z.object({
  firstName: z.string().min(1, "First name required"),
  lastName: z.string().min(1, "Last name required"),
  email: z.email("Invalid email address"),
  phone: z.string().optional(),
  address:z.string().optional(),
});

export const contactsPaginatedSchemae = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(10).default(10),
})
export const contactsSearchSchema = contactsPaginatedSchemae.extend({
  term:z.string().trim().min(1,'search term is required'),
})

export const updateContactSchema = createContactSchema.partial();


export type CreateContactInput = z.infer<typeof createContactSchema>;
export type UpdateContactInput = z.infer<typeof updateContactSchema>;
export type ContactsPaginationInput = z.infer<typeof contactsPaginatedSchemae>;
export type ContactsSearchTermInput = z.infer<typeof contactsSearchSchema>;
