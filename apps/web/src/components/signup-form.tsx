"use client";

import { cn } from "@ngopipagi-fs/ui/lib/utils";
import { Button } from "@ngopipagi-fs/ui/components/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@ngopipagi-fs/ui/components/field";
import { Input } from "@ngopipagi-fs/ui/components/input";
import { HugeiconsIcon } from "@hugeicons/react";
import { LayoutBottomIcon } from "@hugeicons/core-free-icons";
import { useForm } from "@tanstack/react-form";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import z from "zod";
import { useEffect } from "react";

import { authClient } from "@/lib/auth-client";

import Loader from "./loader";

export default function SignupForm({
  onSwitchToSignIn,
  className,
  ...props
}: React.ComponentProps<"div"> & { onSwitchToSignIn?: () => void }) {
  const navigate = useNavigate({
    from: "/",
  });
  const { isPending, data: session } = authClient.useSession();

  // Validate if user is already signed in
  useEffect(() => {
    if (!isPending && session?.user) {
      // User is already signed in, redirect to dashboard
      navigate({
        to: "/dashboard",
      });
    }
  }, [isPending, session, navigate]);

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
      onSubmit: z.object({
        name: z.string().min(2, "Name must be at least 2 characters"),
        email: z.email("Invalid email address"),
        password: z.string().min(8, "Password must be at least 8 characters"),
      }),
    },
  });

  const handleDiscordSignIn = async () => {
    try {
      await authClient.signIn.social(
        { provider: "discord" },
        {
          onSuccess: () => {
            navigate({
              to: "/dashboard",
            });
            toast.success("Signed in with Discord!");
          },
          onError: (error) => {
            toast.error(
              error.error.message || "Failed to sign in with Discord",
            );
          },
        },
      );
    } catch (error) {
      toast.error("An error occurred during Discord sign-in");
    }
  };

  if (isPending) {
    return <Loader />;
  }
  return (
    <div
      className={cn(
        "flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-800",
        className,
      )}
      {...props}
    >
      <div className="w-full max-w-md mx-auto px-4 py-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <div className="flex flex-col items-center gap-2 text-center">
              <a
                href="#"
                className="flex flex-col items-center gap-2 font-medium"
              >
                <div className="flex size-8 items-center justify-center rounded-md">
                  <HugeiconsIcon
                    icon={LayoutBottomIcon}
                    strokeWidth={2}
                    className="size-6"
                  />
                </div>
                <span className="sr-only">Acme Inc.</span>
              </a>
              <h1 className="text-xl font-bold">Welcome to Acme Inc.</h1>
              <FieldDescription>
                Already have an account? <a href="#">Sign in</a>
              </FieldDescription>
            </div>

            <form.Field name="name">
              {(field) => (
                <Field>
                  <FieldLabel htmlFor="name">Username</FieldLabel>
                  <Input
                    id="name"
                    name={field.name}
                    type="text"
                    placeholder="your username"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.map((error) => (
                    <p key={error?.message} className="text-sm text-red-500">
                      {error?.message}
                    </p>
                  ))}
                </Field>
              )}
            </form.Field>

            <form.Field name="email">
              {(field) => (
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input
                    id="email"
                    name={field.name}
                    type="email"
                    placeholder="m@example.com"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.map((error) => (
                    <p key={error?.message} className="text-sm text-red-500">
                      {error?.message}
                    </p>
                  ))}
                </Field>
              )}
            </form.Field>

            <form.Field name="password">
              {(field) => (
                <Field>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Input
                    id="password"
                    name={field.name}
                    type="password"
                    placeholder="••••••••"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                  {field.state.meta.errors.map((error) => (
                    <p key={error?.message} className="text-sm text-red-500">
                      {error?.message}
                    </p>
                  ))}
                </Field>
              )}
            </form.Field>

            <form.Subscribe
              selector={(state) => ({
                canSubmit: state.canSubmit,
                isSubmitting: state.isSubmitting,
              })}
            >
              {({ canSubmit, isSubmitting }) => (
                <Field>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={!canSubmit || isSubmitting}
                  >
                    {isSubmitting ? "Creating account..." : "Create Account"}
                  </Button>
                </Field>
              )}
            </form.Subscribe>

            <FieldSeparator>Or continue with</FieldSeparator>
            <Field className="grid gap-4 sm:grid-cols-3">
              <Button
                variant="outline"
                type="button"
                onClick={handleDiscordSignIn}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="mr-2 h-4 w-4"
                >
                  <path
                    d="M20.317 4.3698a19.7995 19.7995 0 00-4.885-1.515a.361.361 0 00-.38.176c-.211.375-.444.864-.607 1.25a18.697 18.697 0 00-5.569 0c-.163-.386-.395-.875-.607-1.25a.361.361 0 00-.38-.176c-1.735.289-3.385.772-4.885 1.515a.361.361 0 00-.165.136C1.662 10.292 0 15.226 0 20.257a.361.361 0 00.137.295c2.016 1.443 3.969 2.317 5.877 2.906a.361.361 0 00.392-.121c.473-.629.899-1.293 1.264-1.996a.361.361 0 00-.202-.5c-.784-.237-1.529-.541-2.234-.886a.361.361 0 00-.17-.624.361.361 0 00.170.624c.705.345 1.45.649 2.234.886a.361.361 0 00.391-.121c.365.703.79 1.367 1.264 1.996a.36.36 0 00.392.121c1.908-.589 3.861-1.463 5.877-2.906a.361.361 0 00.137-.294c0-4.849-1.623-9.057-3.863-12.659a.361.361 0 00-.165-.136zm-12.992 10.178c-1.098 0-2.01-.998-2.01-2.227s.898-2.227 2.01-2.227c1.12 0 2.028.998 2.01 2.227 0 1.229-.898 2.227-2.01 2.227zm7.975 0c-1.098 0-2.01-.998-2.01-2.227s.898-2.227 2.01-2.227c1.12 0 2.028.998 2.01 2.227 0 1.229-.898 2.227-2.01 2.227z"
                    fill="currentColor"
                  />
                </svg>
                Discord
              </Button>
              <Button variant="outline" type="button">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="mr-2 h-4 w-4"
                >
                  <path
                    d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                    fill="currentColor"
                  />
                </svg>
                Apple
              </Button>
              <Button variant="outline" type="button">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className="mr-2 h-4 w-4"
                >
                  <path
                    d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                    fill="currentColor"
                  />
                </svg>
                Google
              </Button>
            </Field>
          </FieldGroup>
        </form>

        {onSwitchToSignIn && (
          <div className="mt-4 text-center">
            <Button
              variant="link"
              onClick={onSwitchToSignIn}
              className="text-indigo-600 hover:text-indigo-800"
            >
              Already have an account? Sign In
            </Button>
          </div>
        )}

        <FieldDescription className="mt-6 text-center text-sm">
          By clicking continue, you agree to our{" "}
          <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
        </FieldDescription>
      </div>
    </div>
  );
}
