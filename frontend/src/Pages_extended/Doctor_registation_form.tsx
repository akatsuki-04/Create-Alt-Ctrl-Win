import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { registerMutationFn } from "@/lib/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Loader } from "@/components/loader";
import {
  Form,
  FormItem,
  FormField,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// --------------------------------------------------
// Only backend-connected fields
// --------------------------------------------------
const doctorSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be 6+ characters"),

  // optional fields
  dob: z.string().optional(),
  gender: z.string().optional(),
  regNumber: z.string().optional(),
  specialization: z.string().optional(),
});

type DoctorFormValues = z.infer<typeof doctorSchema>;

export default function DoctorRegistrationPage() {
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationFn: registerMutationFn, // same backend call as SignUpForm
  });

  const form = useForm<DoctorFormValues>({
    resolver: zodResolver(doctorSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      dob: "",
      gender: "",
      regNumber: "",
      specialization: "",
    },
  });

  const onSubmit = (values: DoctorFormValues) => {
    if (isPending) return;

    // Only send required backend fields
    const payload = {
      name: values.fullName,
      email: values.email,
      password: values.password,
    };

    mutate(payload, {
      onSuccess: () => {
        toast.success("Doctor registered successfully!");
        navigate("/process_screen");
      },
      onError: () => toast.error("Registration failed"),
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto bg-white p-10 rounded-3xl shadow-sm mt-10">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <h1 className="text-3xl font-semibold mb-8 flex items-center gap-2">
            🩺 Doctor Registration
          </h1>

          {/* ----------------- Required Fields (Backend-connected) ----------------- */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">Required fields</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <label className="font-medium">Full Name *</label>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Dr. Rohan Mehta"
                        className="bg-blue-50/40"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <label className="font-medium">Email *</label>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="doctor@example.com"
                        className="bg-blue-50/40"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Password */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <label className="font-medium">Password *</label>
                    <FormControl>
                      <Input
                        {...field}
                        type="password"
                        placeholder="Enter password"
                        className="bg-blue-50/40"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </section>

          {/* ----------------- Optional Doctor Details ----------------- */}
          <section className="mb-10">
            <h2 className="text-xl font-semibold mb-4">Doctor Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* DOB */}
              <FormField
                control={form.control}
                name="dob"
                render={({ field }) => (
                  <FormItem>
                    <label>Date of Birth</label>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="DD / MM / YYYY"
                        className="bg-blue-50/40"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Gender */}
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <label>Gender</label>
                    <FormControl>
                      <select
                        {...field}
                        className="px-4 py-3 rounded-xl bg-blue-50/40 w-full"
                      >
                        <option value="">Select gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Reg Number */}
              <FormField
                control={form.control}
                name="regNumber"
                render={({ field }) => (
                  <FormItem>
                    <label>Medical Registration Number</label>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="NMC / Council number"
                        className="bg-blue-50/40"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Specialization */}
              <FormField
                control={form.control}
                name="specialization"
                render={({ field }) => (
                  <FormItem>
                    <label>Specialization</label>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="Cardiology, Orthopedics..."
                        className="bg-blue-50/40"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
          </section>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isPending}
            className="px-6 py-3 bg-blue-600 text-white rounded-full text-lg"
          >
            {isPending ? <Loader size="sm" color="white" /> : "Register Doctor"}
          </Button>
        </form>
      </Form>
    </div>
  );
}
