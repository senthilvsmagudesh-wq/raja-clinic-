import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { appointmentSchema, type Appointment, servicesData } from "@shared/schema";
import { Calendar, Clock, CheckCircle, AlertCircle, Phone, Award } from "lucide-react";
import { useState } from "react";

export default function BookAppointment() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<Appointment>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      preferredDate: "",
      preferredTime: "morning",
      service: "",
      reason: "",
    },
  });

  const appointmentMutation = useMutation({
    mutationFn: async (data: Appointment) => {
      return await apiRequest("POST", "/api/appointments", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      form.reset();
      toast({
        title: "Appointment Request Received!",
        description: "We'll contact you within 24 hours to confirm your appointment.",
      });
    },
    onError: (err: unknown) => {
      const message = err instanceof Error ? err.message : "Failed to submit appointment request. Please try again or call us.";
      toast({
        title: "Error",
        description: message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: Appointment) => {
    appointmentMutation.mutate(data);
  };

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full mb-2">
            <Calendar className="w-5 h-5" />
            <span className="text-sm font-medium">Appointment Booking</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-serif leading-tight" data-testid="text-appointment-title">
            Book Your Appointment
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
            Experience exceptional care at <strong>RAJA HEALTH CARE CLINIC</strong>. 
            Schedule your consultation today and take the first step towards better health.
          </p>
          <div className="flex flex-col items-center gap-4 pt-4">
            <div className="flex items-center gap-2 bg-white/10 px-6 py-2 rounded-full">
              <Clock className="w-5 h-5" />
              <span>Mon-Sun: 9:00 AM - 9:00 PM</span>
            </div>
            <a 
              href="tel:+917695991173" 
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 transition-colors px-6 py-3 rounded-full text-lg font-medium"
            >
              <Phone className="w-6 h-6" />
              <span>+91 76959 91173</span>
            </a>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-12 md:py-16 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-50 to-transparent opacity-50"></div>
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Form Section */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="p-1 bg-gradient-to-r from-blue-600 to-cyan-500">
                <div className="bg-white p-1">
                  <div className="p-6 md:p-8">
                    <h2 className="text-2xl md:text-3xl font-bold font-serif text-gray-900 mb-2">
                      Schedule Your Consultation
                    </h2>
                    <p className="text-gray-600 mb-6">
                      Fill in your details and we'll get back to you shortly to confirm your appointment.
                    </p>
              {isSubmitted ? (
                <div className="py-12 text-center space-y-6" data-testid="success-message">
                  <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-12 h-12 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl md:text-3xl font-bold font-serif">
                      Appointment Request Received!
                    </h2>
                    <p className="text-lg text-muted-foreground">
                      Thank you for choosing <strong className="font-bold uppercase">RAJA HEALTH CARE CLINIC</strong>.
                    </p>
                  </div>
                  <div className="bg-accent/50 rounded-lg p-6 space-y-3 text-left">
                    <h3 className="font-semibold flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 text-primary" />
                      What Happens Next?
                    </h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Our staff will review your appointment request</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>You'll receive a confirmation call within 24 hours</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Please bring any relevant medical records to your appointment</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-primary">•</span>
                        <span>Arrive 15 minutes early for registration</span>
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                      data-testid="button-book-another"
                    >
                      Book Another Appointment
                    </Button>
                    <Button 
                      onClick={() => window.location.href = "/"}
                      data-testid="button-home"
                    >
                      Return to Home
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    {/* Personal Information */}
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">
                          Full Name <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="fullName"
                          placeholder="Enter your full name"
                          {...form.register("fullName")}
                          data-testid="input-fullname"
                        />
                        {form.formState.errors.fullName && (
                          <p className="text-sm text-destructive">{form.formState.errors.fullName.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">
                          Email Address <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="your.email@example.com"
                          {...form.register("email")}
                          data-testid="input-email"
                        />
                        {form.formState.errors.email && (
                          <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">
                          Phone Number <span className="text-destructive">*</span>
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+91 76959 91173"
                          {...form.register("phone")}
                          data-testid="input-phone"
                        />
                        <p className="text-xs text-muted-foreground">
                          We'll call you to confirm the appointment
                        </p>
                        {form.formState.errors.phone && (
                          <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Appointment Details */}
                    <div className="border-t pt-6 space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="preferredDate">
                          Preferred Date <span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
                          <Input
                            id="preferredDate"
                            type="date"
                            min={today}
                            className="pl-10"
                            {...form.register("preferredDate")}
                            data-testid="input-date"
                          />
                        </div>
                        {form.formState.errors.preferredDate && (
                          <p className="text-sm text-destructive">{form.formState.errors.preferredDate.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="preferredTime">
                          Preferred Time <span className="text-destructive">*</span>
                        </Label>
                        <Controller
                          name="preferredTime"
                          control={form.control}
                          render={({ field }) => (
                            <Select onValueChange={field.onChange} value={field.value}>
                              <SelectTrigger className="w-full" data-testid="select-time">
                                <div className="flex items-center gap-2">
                                  <Clock className="w-4 h-4 text-muted-foreground" />
                                  <SelectValue placeholder="Select preferred time" />
                                </div>
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="morning">Morning (9:00 AM - 12:00 PM)</SelectItem>
                                <SelectItem value="afternoon">Afternoon (12:00 PM - 3:00 PM)</SelectItem>
                                <SelectItem value="evening">Evening (3:00 PM - 6:00 PM)</SelectItem>
                                <SelectItem value="night">Night (6:00 PM - 9:00 PM)</SelectItem>
                              </SelectContent>
                            </Select>
                          )}
                        />
                        {form.formState.errors.preferredTime && (
                          <p className="text-sm text-destructive">{form.formState.errors.preferredTime.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="service">
                          Department/Service <span className="text-destructive">*</span>
                        </Label>
                        <Controller
                          name="service"
                          control={form.control}
                          render={({ field }) => (
                            <Select onValueChange={field.onChange} value={field.value}>
                              <SelectTrigger className="w-full" data-testid="select-service">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                              <SelectContent>
                                {servicesData.map((service) => (
                                  <SelectItem key={service.id} value={service.id}>
                                    {service.title}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                        {form.formState.errors.service && (
                          <p className="text-sm text-destructive">{form.formState.errors.service.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="reason">
                          Reason for Visit <span className="text-muted-foreground text-xs">(Optional)</span>
                        </Label>
                        <Textarea
                          id="reason"
                          placeholder="Please briefly describe your symptoms or reason for consultation..."
                          rows={4}
                          {...form.register("reason")}
                          data-testid="input-reason"
                        />
                        <p className="text-xs text-muted-foreground">
                          This helps us prepare for your consultation
                        </p>
                        {form.formState.errors.reason && (
                          <p className="text-sm text-destructive">{form.formState.errors.reason.message}</p>
                        )}
                      </div>
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      disabled={appointmentMutation.isPending}
                      data-testid="button-submit"
                    >
                      {appointmentMutation.isPending ? "Submitting..." : "Submit Appointment Request"}
                    </Button>
                  </form>
                </>
              )}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Info Section */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
                <h3 className="text-xl font-bold font-serif mb-4 text-gray-900">Why Choose Us</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Expert Care</h4>
                      <p className="text-sm text-gray-600">15+ years of specialized experience in physiotherapy</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Clinic Hours</h4>
                      <p className="text-sm text-gray-600">
                        Mon-Sun: 9:00 AM - 9:00 PM
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Personalized Care</h4>
                      <p className="text-sm text-gray-600">Customized treatment plans for every patient</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 text-white">
                <h3 className="text-xl font-bold font-serif mb-4">Need Immediate Assistance?</h3>
                <p className="mb-6 text-blue-100">
                  Call us now to speak with our team and schedule your appointment directly.
                </p>
                <div className="space-y-4">
                  <a 
                    href="tel:+917695991173" 
                    className="flex items-center justify-center gap-2 bg-white text-blue-700 font-medium px-6 py-3 rounded-lg hover:bg-opacity-90 transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    +91 76959 91173
                  </a>
                  <div className="text-center text-sm text-blue-100">
                    <p>Mon-Sun: 9:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Information Section */}
      {!isSubmitted && (
        <section className="py-12 bg-accent/20">
          <div className="max-w-4xl mx-auto px-6 md:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    Before Your Appointment
                  </h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Bring any previous medical records or test results</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>List of current medications you are taking</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-primary">•</span>
                      <span>Valid ID proof and insurance details (if applicable)</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Clinic Hours
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Mon-Sun:</span>
                      <span className="font-medium">9:00 AM - 9:00 PM</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
