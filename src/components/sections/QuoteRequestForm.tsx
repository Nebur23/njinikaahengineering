import { useMemo } from "react"
import type { BaseSyntheticEvent } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import type { Content, QuoteSubject } from "@/content/fr"

interface QuoteRequestFormProps {
  content: Content
}

const quoteSubjects = [
  "pelleting",
  "sheller",
  "hose-barb",
  "mechanical-design",
  "electronic-design",
  "industrial-fabrication",
  "custom-manufacturing",
] as const satisfies readonly QuoteSubject[]

function isValidPhoneNumber(value: string) {
  return /^\+?[\d\s().-]+$/.test(value) && (value.match(/\d/g)?.length ?? 0) >= 7
}

function createQuoteSchema(content: Content["quote"]) {
  return z.object({
    name: z.string().trim().min(1, content.errors.required),
    phone: z
      .string()
      .trim()
      .min(1, content.errors.required)
      .refine(isValidPhoneNumber, content.errors.phone),
    email: z
      .string()
      .trim()
      .pipe(z.union([z.literal(""), z.email({ error: content.errors.email })])),
    subject: z.enum(quoteSubjects).optional(),
    description: z
      .string()
      .trim()
      .min(1, content.errors.required)
      .max(content.maxDescriptionLength, content.errors.descriptionMax),
  })
}

type QuoteFormValues = z.infer<ReturnType<typeof createQuoteSchema>>

export function QuoteRequestForm({ content }: QuoteRequestFormProps) {
  const schema = useMemo(() => createQuoteSchema(content.quote), [content.quote])
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      subject: undefined,
      description: "",
    },
    shouldFocusError: true,
  })

  const subjectItems = [
    ...quoteSubjects.map((value) => ({
      value,
      label: content.quote.options[value],
    })),
  ]

  function prepareMessage(values: QuoteFormValues, event?: BaseSyntheticEvent) {
    const message = [
      content.quote.messageGreeting,
      "",
      `${content.quote.messageLabels.name}: ${values.name}`,
      `${content.quote.messageLabels.phone}: ${values.phone}`,
      ...(values.email
        ? [`${content.quote.messageLabels.email}: ${values.email}`]
        : []),
      ...(values.subject
        ? [
            `${content.quote.messageLabels.subject}: ${content.quote.options[values.subject]}`,
          ]
        : []),
      "",
      `${content.quote.messageLabels.description}:`,
      values.description,
    ].join("\n")

    const nativeEvent = event?.nativeEvent
    const submitter =
      typeof SubmitEvent !== "undefined" && nativeEvent instanceof SubmitEvent
        ? nativeEvent.submitter
        : null
    const submitByEmail =
      typeof HTMLButtonElement !== "undefined" &&
      submitter instanceof HTMLButtonElement &&
      submitter.value === "email"
    const destination =
      submitByEmail
        ? `mailto:${content.quote.emailAddress}?subject=${encodeURIComponent(content.quote.emailSubject)}&body=${encodeURIComponent(message)}`
        : `https://wa.me/237641591565?text=${encodeURIComponent(message)}`

    if (typeof window !== "undefined") {
      window.location.assign(destination)
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(prepareMessage)}
      className="mt-8"
    >
      <FieldGroup className="gap-5">
        <Field data-invalid={errors.name ? "true" : undefined}>
          <Label htmlFor="quote-name">{content.quote.nameLabel}</Label>
          <Input
            id="quote-name"
            autoComplete="name"
            placeholder={content.quote.placeholders.name}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "quote-name-error" : undefined}
            {...register("name")}
          />
          {errors.name?.message ? (
            <FieldError id="quote-name-error">{errors.name.message}</FieldError>
          ) : null}
        </Field>

        <Field data-invalid={errors.phone ? "true" : undefined}>
          <Label htmlFor="quote-phone">{content.quote.phoneFieldLabel}</Label>
          <Input
            id="quote-phone"
            type="tel"
            autoComplete="tel"
            placeholder={content.quote.placeholders.phone}
            aria-required="true"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "quote-phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone?.message ? (
            <FieldError id="quote-phone-error">{errors.phone.message}</FieldError>
          ) : null}
        </Field>

        <Field data-invalid={errors.email ? "true" : undefined}>
          <Label htmlFor="quote-email">{content.quote.emailFieldLabel}</Label>
          <Input
            id="quote-email"
            type="email"
            autoComplete="email"
            placeholder={content.quote.placeholders.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "quote-email-error" : undefined}
            {...register("email")}
          />
          {errors.email?.message ? (
            <FieldError id="quote-email-error">{errors.email.message}</FieldError>
          ) : null}
        </Field>

        <Field>
          <Label htmlFor="quote-subject">{content.quote.subjectLabel}</Label>
          <Controller
            name="subject"
            control={control}
            render={({ field }) => (
              <Select
                items={subjectItems}
                value={field.value ?? null}
                onValueChange={(value) => field.onChange(value ?? undefined)}
              >
                <SelectTrigger
                  id="quote-subject"
                  ref={field.ref}
                  name={field.name}
                  onBlur={field.onBlur}
                  className="w-full"
                >
                  <SelectValue placeholder={content.quote.placeholders.subject} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {subjectItems.map((item) => (
                      <SelectItem
                        key={item.value}
                        value={item.value}
                      >
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
        </Field>

        <Field data-invalid={errors.description ? "true" : undefined}>
          <Label htmlFor="quote-description">
            {content.quote.descriptionLabel}
          </Label>
          <Textarea
            id="quote-description"
            rows={5}
            maxLength={content.quote.maxDescriptionLength}
            placeholder={content.quote.placeholders.description}
            aria-required="true"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description ? "quote-description-error" : undefined
            }
            {...register("description")}
          />
          {errors.description?.message ? (
            <FieldError id="quote-description-error">
              {errors.description.message}
            </FieldError>
          ) : null}
        </Field>
      </FieldGroup>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Button
          type="submit"
          value="whatsapp"
          className="h-12 rounded-full px-6"
        >
          {content.quote.sendViaWhatsApp}
        </Button>
        <Button
          type="submit"
          value="email"
          variant="outline"
          className="h-12 rounded-full px-6"
        >
          {content.quote.sendByEmail}
        </Button>
      </div>
    </form>
  )
}
