"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/lib/site";
import type { Product } from "@/lib/products";

export function EnquiryDialog({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState(
    `Hi, I'd like to know more about the ${product.name} (${product.color}).`
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = `Enquiry: ${product.name} (${product.color})`;
    const bodyLines = [
      message,
      "",
      `Name: ${name || "-"}`,
      `Phone: ${phone || "-"}`,
      `Product: ${product.name} — ${product.color}, ${product.sizes}`,
    ];
    const body = bodyLines.join("\n");

    const mailtoUrl = `mailto:${siteConfig.enquiryEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="flex-1 gap-1.5 rounded-full border-2 border-ink/15 bg-white text-ink hover:bg-sunshine/30 hover:text-ink"
          />
        }
      >
        <Mail className="size-4" aria-hidden />
        Send Enquiry
      </DialogTrigger>
      <DialogContent className="rounded-3xl border-2 border-dashed border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-ink">
            Enquire about this outfit
          </DialogTitle>
          <DialogDescription>
            {product.name} — {product.color}, sizes {product.sizes}. We&apos;ll
            open your email app with the details filled in.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor="enquiry-name">Your name</Label>
            <Input
              id="enquiry-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Parent's name"
              required
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="enquiry-phone">Phone number</Label>
            <Input
              id="enquiry-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="98765 43210"
              required
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="enquiry-message">Message</Label>
            <Textarea
              id="enquiry-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button
              type="submit"
              className="w-full gap-1.5 rounded-full bg-coral text-coral-foreground hover:bg-coral/90"
            >
              <Send className="size-4" aria-hidden />
              Open in Email
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
