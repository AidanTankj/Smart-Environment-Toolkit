"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  FormProvider,
  useFormContext,
} from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { DEFAULT_CONFIG, useConfig } from "@/lib/config";

const formSchema = z.object({
  picoId: z
    .string()
    .min(1, {
      message: "ID must be a valid string",
    })
    .max(999, {
      message: "ID must be a number between 1 - 999",
    }),
  passportNo: z.string().regex(/^[A-Z]{1,2}[0-9]{6,9}$/, {
    message:
      "Passport number must start with 1-2 uppercase letters followed by 6-9 digits.",
  }),
});

const formSchema2 = z.object({
  picoId: z.string().min(1, {
    message: "ID must be a valid string",
  }),
  staffId: z.string().min(1, {
    message: "ID must be a number between 1 - 999",
  }),
});

const formSchema3 = z.object({
  picoId: z.string().min(1, {
    message: "ID must be a valid string",
  }),
  luggagepicoId: z.string().min(1, {
    message: "ID must be a valid string",
  }),
  passportNo: z.string().regex(/^[A-Z]{1,2}[0-9]{6,9}$/, {
    message:
      "Passport number must start with 1-2 uppercase letters followed by 6-9 digits.",
  }),
});

const formSchema4 = z.object({
  password: z
    .string()
    .min(8, {
      message: "Password must be at least 8 characters long",
    })
    .max(128, {
      message: "Password must not exceed 128 characters",
    }),
  staffId: z.string().min(1, { message: "ID must be a valid string" }), // Change to string()
});

const formSchema5 = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters long." })
    .max(50, { message: "Name must be at most 50 characters long." })
    .regex(/^[A-Za-z\s]+$/, {
      message: "Name can only contain letters and spaces.",
    }),

  surname: z
    .string()
    .min(2, { message: "Surname must be at least 2 characters long." })
    .max(50, { message: "Surname must be at most 50 characters long." })
    .regex(/^[A-Za-z\s]+$/, {
      message: "Surname can only contain letters and spaces.",
    }),

  username: z
    .string()
    .min(4, { message: "Username must be at least 4 characters long." })
    .max(20, { message: "Username must be at most 20 characters long." })
    .regex(/^[A-Za-z0-9]+$/, {
      message: "Username can only contain letters and numbers.",
    }),
});

const formSchemaIssue = z.object({
  issueType: z.string().min(1, {
    message: "Please select an emergency type.",
  }),

  issueDescription: z
    .string()
    .min(2, { message: "Description must be at least 2 characters long." })
    .max(500, { message: "Description must be at most 500 characters long." }), // Extended max length for detailed description

  issueDate: z.string().refine((value) => !isNaN(Date.parse(value)), {
    message: "Invalid date format. Please provide a valid timestamp.",
  }), // Ensures the date is a valid timestamp

  issueZoneN: z
    .string()
    .min(1, { message: "Zone identifier must be at least 1 character long." })
    .max(3, { message: "Zone identifier must be at most 3 characters long." }) // Restricts to max 3 characters
    .regex(/^[0-9]+$/, {
      message: "Zone must only contain numeric values.",
    }),
});

export default formSchemaIssue;

const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue,
);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState } = useFormContext();

  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  };
};

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue,
);

const FormItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div ref={ref} className={cn("space-y-2", className)} {...props} />
    </FormItemContext.Provider>
  );
});
FormItem.displayName = "FormItem";

const FormLabel = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => {
  const { error, formItemId } = useFormField();

  return (
    <Label
      ref={ref}
      className={cn(error && "text-red-500 dark:text-red-900", className)}
      htmlFor={formItemId}
      {...props}
    />
  );
});
FormLabel.displayName = "FormLabel";

const FormControl = React.forwardRef<
  React.ElementRef<typeof Slot>,
  React.ComponentPropsWithoutRef<typeof Slot>
>(({ ...props }, ref) => {
  const { error, formItemId, formDescriptionId, formMessageId } =
    useFormField();

  return (
    <Slot
      ref={ref}
      id={formItemId}
      aria-describedby={
        !error
          ? `${formDescriptionId}`
          : `${formDescriptionId} ${formMessageId}`
      }
      aria-invalid={!!error}
      {...props}
    />
  );
});
FormControl.displayName = "FormControl";

const FormDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const { formDescriptionId } = useFormField();

  return (
    <p
      ref={ref}
      id={formDescriptionId}
      className={cn(
        "text-[0.8rem] text-neutral-500 dark:text-neutral-400",
        className,
      )}
      {...props}
    />
  );
});
FormDescription.displayName = "FormDescription";

const FormMessage = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  const { error, formMessageId } = useFormField();
  const body = error ? String(error?.message) : children;

  if (!body) {
    return null;
  }

  return (
    <p
      ref={ref}
      id={formMessageId}
      className={cn(
        "text-[0.8rem] font-medium text-red-500 dark:text-red-900",
        className,
      )}
      {...props}
    >
      {body}
    </p>
  );
});
FormMessage.displayName = "FormMessage";

export function ProfileForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      picoId: undefined,
      passportNo: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    //Submit button function

    console.log(values);

    // Submit on api endpoint api/check-in/passenger
    const res = await fetch("/api/check-in/passenger", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        personPicoId: values.picoId,
        passportN: values.passportNo,
      }),
      credentials: "include",
    });

    console.log("res form 1", res);

    if (res.ok) {
      toast("Passenger successfully checked-in!", {
        description: `Passport No: ${values.passportNo}`,
      });
    } else {
      toast("Error", { description: "Check-in failed." });
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mt-4 space-y-4 text-gray-800"
      >
        <FormField
          control={form.control}
          name="picoId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pico ID</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Enter your Pico ID"
                  {...field}
                  value={field.value || ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="passportNo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Passport Number</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your Passport Number"
                  {...field}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="!mt-6 bg-opacity-70">
          Submit
        </Button>
      </form>
    </Form>
  );
}

export function ProfileForm2() {
  const form = useForm<z.infer<typeof formSchema2>>({
    resolver: zodResolver(formSchema2),
    defaultValues: {
      picoId: undefined,
      staffId: undefined,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema2>) {
    console.log(values);

    // Submit on api endpoint api/check-in/staff
    const res = await fetch("/api/check-in/staff", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        visitorPicoId: values.picoId,
        staffId: values.staffId,
      }),
      credentials: "include",
    });

    console.log("res form 2", res.json());
    if (res.ok) {
      toast("Staff successfully checked-in!", {
        description: `Staff No: ${values.staffId}`,
      });
    } else {
      toast("Error", { description: "Check-in failed." });
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mt-4 space-y-4 text-gray-800"
      >
        <FormField
          control={form.control}
          name="picoId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Pico ID</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Enter your Pico ID"
                  {...field}
                  value={field.value || ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="staffId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Staff ID</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Enter your Staff ID"
                  {...field}
                  value={field.value || ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="!mt-6 bg-opacity-70">
          Submit
        </Button>
      </form>
    </Form>
  );
}

export function ProfileForm3() {
  const form = useForm<z.infer<typeof formSchema3>>({
    resolver: zodResolver(formSchema3),
    defaultValues: {
      picoId: undefined,
      luggagepicoId: undefined,
      passportNo: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema3>) {
    console.log(values);

    // Submit on api endpoint api/check-in/luggage
    const res = await fetch("/api/check-in/luggage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        personPicoId: values.picoId,
        luggagePicoId: values.luggagepicoId,
        passportN: values.passportNo,
      }),
      credentials: "include",
    });

    console.log("res form 3", res.json());
    if (res.ok) {
      toast("Luggage successfully checked-in!", {
        description: `Luggage No: ${values.luggagepicoId}`,
      });
    } else {
      toast("Error", { description: "Check-in failed." });
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mt-4 space-y-4 text-gray-800"
      >
        <FormField
          control={form.control}
          name="picoId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Person Pico ID</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Enter your Pico ID"
                  {...field}
                  value={field.value || ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="luggagepicoId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Luggage Pico ID</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Enter your Luggage Pico ID"
                  {...field}
                  value={field.value || ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="passportNo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Passport Number</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your Passport Number"
                  {...field}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="!mt-6 bg-opacity-70">
          Submit
        </Button>
      </form>
    </Form>
  );
}

export function ProfileForm4() {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema4>>({
    resolver: zodResolver(formSchema4),
    defaultValues: {
      staffId: undefined,
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema4>) {
    //Submit button function

    router.push("/");
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mt-4 space-y-4 text-gray-800"
      >
        <FormField
          control={form.control}
          name="staffId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Staff ID</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Enter your Staff ID"
                  {...field}
                  value={field.value || ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  {...field}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="!mt-6 bg-black">
          Submit
        </Button>
      </form>
    </Form>
  );
}

export function AddStaffForm({
  setOpen,
}: {
  setOpen: (open: boolean) => void;
}) {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema5>>({
    resolver: zodResolver(formSchema5),
    defaultValues: {
      name: "",
      surname: "",
      username: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema5>) {
    //Submit button function
    console.log(values);

    const response = await fetch("/api/staff/create-staff", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      credentials: "include",
    });

    console.log("Response:", response.json());

    setOpen(false);
    router.refresh();
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4 text-gray-800"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your name"
                  {...field}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="surname"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Surname</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your surname"
                  {...field}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter your preferred username"
                  {...field}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="!mt-6 bg-opacity-70">
          Submit
        </Button>
      </form>
    </Form>
  );
}

export function AddIssueForm({
  setOpen,
}: {
  setOpen: (open: boolean) => void;
}) {
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchemaIssue>>({
    resolver: zodResolver(formSchemaIssue),
    defaultValues: {
      issueType: "",
      issueDescription: "",
      issueZoneN: "",
      issueDate: new Date().toISOString(), // Default to current timestamp
    },
  });

  const { config } = useConfig(); // Get config
  const [loadingTimeout, setLoadingTimeout] = useState(false);
  const [defaultConfigLoaded, setDefaultConfigLoaded] = useState(false);


  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setLoadingTimeout(true);
    }, 7000); // 7000 milliseconds = 7 seconds

    return () => clearTimeout(timeoutId); // Cleanup timeout on unmount
  }, []);

  useEffect(() => {
    if (loadingTimeout && (!config || !config.checkinTabs)) {
      setDefaultConfigLoaded(true);
      toast.warning('Default configuration loaded.');
    }
  }, [loadingTimeout, config]);

  const issueTypes =
    config && config.issueTypes && !loadingTimeout
      ? config.issueTypes
      : DEFAULT_CONFIG.issueTypes;
    
  if (!config || (!config.issueTypes && !loadingTimeout)) {
    return <div className="rounded border bg-white text-black p-4 h-14">Loading...</div>;
  }

  async function onSubmit(values: z.infer<typeof formSchemaIssue>) {
    console.log("Submitting Issue:", values);

    const response = await fetch("/api/issues/new-issue", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      credentials: "include",
    });

    console.log("Response:", await response.json());

    setOpen(false);
    router.refresh();
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-4 text-gray-800"
      >
        {/* Issue Type (Dropdown) */}
        <FormField
          control={form.control}
          name="issueType"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Type of Emergency</FormLabel>
              <FormControl>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <SelectTrigger className="bg-white bg-opacity-90 text-black">
                    <SelectValue placeholder="Select an emergency type" />
                  </SelectTrigger>
                  <SelectContent>
                    {issueTypes.map((issue) => (
                      <SelectItem key={issue.value} value={issue.value}>
                        {issue.emoji} {issue.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Issue Description */}
        <FormField
          control={form.control}
          name="issueDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter the issue description"
                  {...field}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Issue Date (Timestamp) */}
        <FormField
          control={form.control}
          name="issueDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Issue Date & Time</FormLabel>
              <FormControl>
                <Input
                  type="datetime-local"
                  value={
                    field.value
                      ? new Date(field.value).toISOString().slice(0, 16)
                      : ""
                  }
                  onChange={(e) => {
                    const date = new Date(e.target.value);
                    const formattedDate = date
                      .toISOString()
                      .replace(/\.\d{3}Z$/, "Z"); // Removes milliseconds
                    field.onChange(formattedDate);
                  }}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Zone Number */}
        <FormField
          control={form.control}
          name="issueZoneN"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Zone Number</FormLabel>
              <FormControl>
                <Input
                  placeholder="Enter the zone number (e.g., 2)"
                  {...field}
                  className="bg-white bg-opacity-90 text-black"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Submit Button */}
        <Button type="submit" className="!mt-6 bg-opacity-70">
          Submit
        </Button>
      </form>
    </Form>
  );
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
};
