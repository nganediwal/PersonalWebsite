import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function ContactSection() {
  const { toast } = useToast();
  
  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    }
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Failed to send message",
        description: "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    }
  });

  const onSubmit = (data: InsertContactMessage) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: "fas fa-envelope",
      title: "Email",
      value: "neelkanthganediwal@gmail.com",
      link: "mailto:neelkanthganediwal@gmail.com"
    },
    {
      icon: "fas fa-phone", 
      title: "Phone",
      value: "(954) 675-3933",
      link: "tel:9546753933"
    },
    {
      icon: "fas fa-map-marker-alt",
      title: "Location",
      value: "698 NE 1st Ave, Miami, FL 33132",
      subValue: "Miami-Fort Lauderdale Area"
    },
    {
      icon: "fab fa-linkedin",
      title: "LinkedIn", 
      value: "linkedin.com/in/neelganediwal",
      link: "https://www.linkedin.com/in/neelganediwal"
    }
  ];

  return (
    <section id="contact" className="py-16 bg-card">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-contact-heading">
          Get In Touch
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-4" data-testid={`contact-info-${index}`}>
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    <i className={`${info.icon} text-xl`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold" data-testid={`text-contact-title-${index}`}>
                      {info.title}
                    </h4>
                    {info.link ? (
                      <a 
                        href={info.link} 
                        target={info.link.startsWith('http') ? '_blank' : undefined}
                        rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="text-primary hover:text-primary/80 transition-colors"
                        data-testid={`link-contact-${index}`}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-muted-foreground" data-testid={`text-contact-value-${index}`}>
                        {info.value}
                      </p>
                    )}
                    {info.subValue && (
                      <p className="text-muted-foreground" data-testid={`text-contact-subvalue-${index}`}>
                        {info.subValue}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Contact Form */}
            <div className="bg-secondary rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-6" data-testid="text-form-heading">
                Send a Message
              </h3>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    {...form.register("name")}
                    placeholder="Your Name"
                    className="mt-2"
                    data-testid="input-name"
                  />
                  {form.formState.errors.name && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-name">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    {...form.register("email")}
                    placeholder="your@email.com"
                    className="mt-2"
                    data-testid="input-email"
                  />
                  {form.formState.errors.email && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-email">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    {...form.register("subject")}
                    placeholder="Subject"
                    className="mt-2"
                    data-testid="input-subject"
                  />
                  {form.formState.errors.subject && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-subject">
                      {form.formState.errors.subject.message}
                    </p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    {...form.register("message")}
                    placeholder="Your message..."
                    rows={4}
                    className="mt-2"
                    data-testid="input-message"
                  />
                  {form.formState.errors.message && (
                    <p className="text-destructive text-sm mt-1" data-testid="error-message">
                      {form.formState.errors.message.message}
                    </p>
                  )}
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={contactMutation.isPending}
                  data-testid="button-submit-contact"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
