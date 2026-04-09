import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitQuote } from "@/hooks/useQuotes";
import { BUDGET_RANGES, OCCASIONS, type QuoteRequestInput } from "@/types";
import { Cake, CheckCircle, Heart, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type FormData = {
  customerName: string;
  email: string;
  phone: string;
  occasion: string;
  preferredDate: string;
  flavorPreferences: string;
  budgetRange: string;
  specialRequests: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const EMPTY_FORM: FormData = {
  customerName: "",
  email: "",
  phone: "",
  occasion: "",
  preferredDate: "",
  flavorPreferences: "",
  budgetRange: "",
  specialRequests: "",
};

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.customerName.trim()) errors.customerName = "Your name is required.";
  if (!data.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.occasion) errors.occasion = "Please select an occasion.";
  if (!data.preferredDate) errors.preferredDate = "Preferred date is required.";
  if (!data.flavorPreferences.trim())
    errors.flavorPreferences = "Please describe your flavor preferences.";
  if (!data.budgetRange) errors.budgetRange = "Please select a budget range.";
  return errors;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="text-xs text-destructive mt-1" role="alert">
      {message}
    </p>
  );
}

function FormField({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <Label className="font-body text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-primary ml-0.5">*</span>}
      </Label>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
      {children}
      <FieldError message={error} />
    </div>
  );
}

export default function QuotePage() {
  const [form, setForm] = useState<FormData>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const submitQuote = useSubmitQuote();

  const set = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const updated = { ...form, [field]: value };
      const newErrors = validateForm(updated);
      setErrors((prev) => ({ ...prev, [field]: newErrors[field] }));
    }
  };

  const blur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validateForm(form);
    setErrors((prev) => ({ ...prev, [field]: newErrors[field] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = Object.keys(form).reduce<typeof touched>((acc, k) => {
      acc[k as keyof FormData] = true;
      return acc;
    }, {});
    setTouched(allTouched);
    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const input: QuoteRequestInput = {
      customerName: form.customerName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      occasion: form.occasion,
      preferredDate: form.preferredDate,
      flavorPreferences: form.flavorPreferences.trim(),
      budgetRange: form.budgetRange,
      specialRequests: form.specialRequests.trim(),
    };

    submitQuote.mutate(input, {
      onSuccess: () => {
        setSubmittedName(form.customerName.trim().split(" ")[0]);
      },
    });
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setTouched({});
    setSubmittedName(null);
    submitQuote.reset();
  };

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero banner */}
      <section className="bg-card border-b border-border py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-4"
          >
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-body font-medium">
              <Cake className="w-4 h-4" />
              Custom Cake Quotes
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl md:text-5xl text-foreground mb-3 leading-tight"
          >
            Let's Bake Your{" "}
            <span className="text-primary italic">Dream Cake</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-body text-muted-foreground text-lg"
          >
            Tell us about your vision and we'll craft a personalised quote just
            for you.
          </motion.p>
        </div>
      </section>

      {/* Form / Success */}
      <section className="py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {submittedName ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4 }}
                className="bg-card border border-border rounded-2xl shadow-warm p-10 text-center"
                data-ocid="quote-success"
              >
                <div className="flex justify-center mb-5">
                  <span className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </span>
                </div>
                <h2 className="font-display text-3xl text-foreground mb-3">
                  Thank you, {submittedName}!
                </h2>
                <p className="font-body text-muted-foreground text-base mb-2">
                  Your quote request has been received. We'll review your
                  details and get back to you within{" "}
                  <span className="text-foreground font-medium">
                    1–2 business days
                  </span>
                  .
                </p>
                <p className="font-body text-muted-foreground text-sm mb-8">
                  Can't wait to make something sweet for you! 🎂
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="border-primary/40 text-primary hover:bg-primary/5 transition-smooth"
                  data-ocid="quote-another-btn"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Submit another quote
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
              >
                <div className="bg-card border border-border rounded-2xl shadow-warm overflow-hidden">
                  {/* Form header strip */}
                  <div className="bg-primary/5 border-b border-border px-8 py-5 flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="font-body text-sm text-muted-foreground">
                      Fields marked with{" "}
                      <span className="text-primary font-semibold">*</span> are
                      required.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="p-8 space-y-6"
                    data-ocid="quote-form"
                  >
                    {/* Personal info */}
                    <div>
                      <h2 className="font-display text-lg text-foreground mb-4">
                        About You
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          label="Full Name"
                          required
                          error={
                            touched.customerName
                              ? errors.customerName
                              : undefined
                          }
                        >
                          <Input
                            id="customerName"
                            value={form.customerName}
                            onChange={(e) =>
                              set("customerName", e.target.value)
                            }
                            onBlur={() => blur("customerName")}
                            placeholder="Jane Smith"
                            autoComplete="name"
                            aria-required="true"
                            data-ocid="input-name"
                            className={
                              errors.customerName && touched.customerName
                                ? "border-destructive"
                                : ""
                            }
                          />
                        </FormField>

                        <FormField
                          label="Email Address"
                          required
                          error={touched.email ? errors.email : undefined}
                        >
                          <Input
                            id="email"
                            type="email"
                            value={form.email}
                            onChange={(e) => set("email", e.target.value)}
                            onBlur={() => blur("email")}
                            placeholder="jane@example.com"
                            autoComplete="email"
                            aria-required="true"
                            data-ocid="input-email"
                            className={
                              errors.email && touched.email
                                ? "border-destructive"
                                : ""
                            }
                          />
                        </FormField>

                        <FormField
                          label="Phone Number"
                          hint="Optional — helpful for quick questions"
                          error={touched.phone ? errors.phone : undefined}
                        >
                          <Input
                            id="phone"
                            type="tel"
                            value={form.phone}
                            onChange={(e) => set("phone", e.target.value)}
                            onBlur={() => blur("phone")}
                            placeholder="+1 (555) 000-0000"
                            autoComplete="tel"
                            data-ocid="input-phone"
                          />
                        </FormField>
                      </div>
                    </div>

                    <div className="border-t border-border" />

                    {/* Cake details */}
                    <div>
                      <h2 className="font-display text-lg text-foreground mb-4">
                        Your Cake
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          label="Occasion"
                          required
                          error={touched.occasion ? errors.occasion : undefined}
                        >
                          <Select
                            value={form.occasion}
                            onValueChange={(v) => {
                              set("occasion", v);
                              setTouched((p) => ({ ...p, occasion: true }));
                            }}
                          >
                            <SelectTrigger
                              data-ocid="select-occasion"
                              className={
                                errors.occasion && touched.occasion
                                  ? "border-destructive"
                                  : ""
                              }
                            >
                              <SelectValue placeholder="Select occasion" />
                            </SelectTrigger>
                            <SelectContent>
                              {OCCASIONS.map((occ) => (
                                <SelectItem key={occ} value={occ}>
                                  {occ}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormField>

                        <FormField
                          label="Preferred Date"
                          required
                          hint="When do you need the cake?"
                          error={
                            touched.preferredDate
                              ? errors.preferredDate
                              : undefined
                          }
                        >
                          <Input
                            id="preferredDate"
                            type="date"
                            value={form.preferredDate}
                            min={minDateStr}
                            onChange={(e) =>
                              set("preferredDate", e.target.value)
                            }
                            onBlur={() => blur("preferredDate")}
                            aria-required="true"
                            data-ocid="input-date"
                            className={
                              errors.preferredDate && touched.preferredDate
                                ? "border-destructive"
                                : ""
                            }
                          />
                        </FormField>

                        <FormField
                          label="Budget Range"
                          required
                          error={
                            touched.budgetRange ? errors.budgetRange : undefined
                          }
                        >
                          <Select
                            value={form.budgetRange}
                            onValueChange={(v) => {
                              set("budgetRange", v);
                              setTouched((p) => ({ ...p, budgetRange: true }));
                            }}
                          >
                            <SelectTrigger
                              data-ocid="select-budget"
                              className={
                                errors.budgetRange && touched.budgetRange
                                  ? "border-destructive"
                                  : ""
                              }
                            >
                              <SelectValue placeholder="Select budget" />
                            </SelectTrigger>
                            <SelectContent>
                              {BUDGET_RANGES.map((b) => (
                                <SelectItem key={b} value={b}>
                                  {b}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormField>
                      </div>

                      <div className="mt-4 space-y-4">
                        <FormField
                          label="Flavor Preferences"
                          required
                          hint="e.g. Vanilla sponge with lemon curd and buttercream, or chocolate ganache"
                          error={
                            touched.flavorPreferences
                              ? errors.flavorPreferences
                              : undefined
                          }
                        >
                          <Input
                            id="flavorPreferences"
                            value={form.flavorPreferences}
                            onChange={(e) =>
                              set("flavorPreferences", e.target.value)
                            }
                            onBlur={() => blur("flavorPreferences")}
                            placeholder="Describe your ideal flavors…"
                            aria-required="true"
                            data-ocid="input-flavors"
                            className={
                              errors.flavorPreferences &&
                              touched.flavorPreferences
                                ? "border-destructive"
                                : ""
                            }
                          />
                        </FormField>

                        <FormField
                          label="Special Requests"
                          hint="Themes, colours, dietary requirements, allergens, decorations…"
                        >
                          <Textarea
                            id="specialRequests"
                            value={form.specialRequests}
                            onChange={(e) =>
                              set("specialRequests", e.target.value)
                            }
                            placeholder="Tell us anything else that would make your cake perfect…"
                            rows={4}
                            data-ocid="input-special"
                            className="resize-none"
                          />
                        </FormField>
                      </div>
                    </div>

                    {/* Submit */}
                    <div className="pt-2">
                      {submitQuote.isError && (
                        <p
                          className="text-sm text-destructive mb-4 bg-destructive/5 border border-destructive/20 rounded-lg px-4 py-3"
                          role="alert"
                        >
                          Something went wrong submitting your request. Please
                          try again.
                        </p>
                      )}
                      <Button
                        type="submit"
                        disabled={submitQuote.isPending}
                        className="w-full h-12 font-body font-semibold text-base shadow-warm transition-smooth"
                        data-ocid="submit-quote-btn"
                      >
                        {submitQuote.isPending ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-primary-foreground/40 border-t-primary-foreground rounded-full animate-spin" />
                            Sending your request…
                          </span>
                        ) : (
                          <span className="flex items-center gap-2">
                            <Cake className="w-4 h-4" />
                            Request My Quote
                          </span>
                        )}
                      </Button>
                      <p className="text-center text-xs text-muted-foreground mt-3">
                        We'll be in touch within 1–2 business days 🎂
                      </p>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
