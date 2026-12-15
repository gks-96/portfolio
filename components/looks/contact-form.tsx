"use client";

import { sendEmail } from "@/actions/sendEmail";
import { useRef } from "react";
import { useFormStatus } from "react-dom";
import toast from "react-hot-toast";

type LookContactFormProps = {
  labelClassName: string;
  inputClassName: string;
  buttonClassName: string;
};

function SendButton({ className }: { className: string }) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className={className}>
      {pending ? "Sending…" : "Send"}
    </button>
  );
}

export default function LookContactForm({
  labelClassName,
  inputClassName,
  buttonClassName,
}: LookContactFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      className="mt-8 flex flex-col gap-5 text-left"
      action={async (formData) => {
        const { error } = await sendEmail(formData);
        if (error) {
          toast.error(error);
          return;
        }
        toast.success("Email sent successfully");
        formRef.current?.reset();
      }}
    >
      <label className={labelClassName}>
        Email
        <input
          className={inputClassName}
          type="email"
          name="senderEmail"
          required
          maxLength={500}
          autoComplete="email"
          placeholder="you@example.com"
        />
      </label>
      <label className={labelClassName}>
        Message
        <textarea
          className={`${inputClassName} min-h-40 resize-y`}
          name="senderMessage"
          required
          maxLength={5000}
          placeholder="What would you like to talk about?"
        />
      </label>
      <SendButton className={buttonClassName} />
    </form>
  );
}
