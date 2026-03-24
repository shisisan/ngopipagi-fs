import { Button } from "@ngopipagi-fs/ui/components/button";
import { Input } from "@ngopipagi-fs/ui/components/input";
import { Label } from "@ngopipagi-fs/ui/components/label";
import { useForm } from "@tanstack/react-form";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import z from "zod";

import { authClient } from "@/lib/auth-client";

import Loader from "./loader";

const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function SignUpForm({
  onSwitchToSignIn,
}: {
  onSwitchToSignIn: () => void;
}) {
  const navigate = useNavigate({
    from: "/",
  });
  const { data: session, isPending } = authClient.useSession();

  // Redirect if already signed in
  React.useEffect(() => {
    if (session?.user) {
      navigate({ to: "/dashboard" });
    }
  }, [session?.user, navigate]);

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      name: "",
    },
    onSubmit: async ({ value }) => {
      await authClient.signUp.email(
        {
          email: value.email,
          password: value.password,
          name: value.name,
        },
        {
          onSuccess: () => {
            navigate({
              to: "/dashboard",
            });
            toast.success("Sign up successful");
          },
          onError: (error) => {
            toast.error(error.error.message || error.error.statusText);
          },
        },
      );
    },
    validators: {
      onSubmit: signUpSchema,
    },
  });

  const handleDiscordSignUp = async () => {
    try {
      await authClient.signIn.social(
        { provider: "discord" },
        {
          onSuccess: () => {
            navigate({
              to: "/dashboard",
            });
            toast.success("Signed up with Discord!");
          },
          onError: (error) => {
            toast.error(
              error.error.message || "Failed to sign up with Discord",
            );
          },
        },
      );
    } catch (error) {
      toast.error("An error occurred during Discord sign-up");
    }
  };

  if (isPending) {
    return <Loader />;
  }

  return (
    <div className="mx-auto w-full mt-10 max-w-md p-6">
      <h1 className="mb-6 text-center text-3xl font-bold">Create Account</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="space-y-4"
      >
        <div>
          <form.Field name="name">
            {(field) => (
              <div className="space-y-2">
                <Label htmlFor={field.name}>Name</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.map((error) => (
                  <p key={error?.message} className="text-red-500">
                    {error?.message}
                  </p>
                ))}
              </div>
            )}
          </form.Field>
        </div>

        <div>
          <form.Field name="email">
            {(field) => (
              <div className="space-y-2">
                <Label htmlFor={field.name}>Email</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  type="email"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.map((error) => (
                  <p key={error?.message} className="text-red-500">
                    {error?.message}
                  </p>
                ))}
              </div>
            )}
          </form.Field>
        </div>

        <div>
          <form.Field name="password">
            {(field) => (
              <div className="space-y-2">
                <Label htmlFor={field.name}>Password</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  type="password"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
                {field.state.meta.errors.map((error) => (
                  <p key={error?.message} className="text-red-500">
                    {error?.message}
                  </p>
                ))}
              </div>
            )}
          </form.Field>
        </div>

        <form.Subscribe
          selector={(state) => ({
            canSubmit: state.canSubmit,
            isSubmitting: state.isSubmitting,
          })}
        >
          {({ canSubmit, isSubmitting }) => (
            <Button
              type="submit"
              className="w-full"
              disabled={!canSubmit || isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Sign Up"}
            </Button>
          )}
        </form.Subscribe>

        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-white px-2 text-gray-500">
              Or continue with
            </span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleDiscordSignUp}
          className="w-full"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className="mr-2 h-4 w-4"
          >
            <path
              d="M20.317 4.3698a19.7995 19.7995 0 00-4.885-1.515a.361.361 0 00-.38.176c-.211.375-.444.864-.607 1.25a18.697 18.697 0 00-5.569 0c-.163-.386-.395-.875-.607-1.25a.361.361 0 00-.38-.176c-1.735.289-3.385.772-4.885 1.515a.361.361 0 00-.165.136C1.662 10.292 0 15.226 0 20.257a.361.361 0 00.137.295c2.016 1.443 3.969 2.317 5.877 2.906a.361.361 0 00.392-.121c.473-.629.899-1.293 1.264-1.996a.361.361 0 00-.202-.5c-.784-.237-1.529-.541-2.234-.886a.361.361 0 00-.17-.624.361.361 0 00.17.624c.705.345 1.45.649 2.234.886a.361.361 0 00.391-.121c.365.703.79 1.367 1.264 1.996a.36.36 0 00.392.121c1.908-.589 3.861-1.463 5.877-2.906a.361.361 0 00.137-.294c0-4.849-1.623-9.057-3.863-12.659a.361.361 0 00-.165-.136zm-12.992 10.178c-1.098 0-2.01-.998-2.01-2.227s.898-2.227 2.01-2.227c1.12 0 2.028.998 2.01 2.227 0 1.229-.898 2.227-2.01 2.227zm7.975 0c-1.098 0-2.01-.998-2.01-2.227s.898-2.227 2.01-2.227c1.12 0 2.028.998 2.01 2.227 0 1.229-.898 2.227-2.01 2.227z"
              fill="currentColor"
            />
          </svg>
          Discord
        </Button>
      </form>

      <div className="mt-4 text-center">
        <Button
          variant="link"
          onClick={onSwitchToSignIn}
          className="text-indigo-600 hover:text-indigo-800"
        >
          Already have an account? Sign In
        </Button>
      </div>
    </div>
  );
}
