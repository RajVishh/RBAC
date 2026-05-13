"use client";

import { useState, useTransition } from "react";
import { loginAction } from "./actions";
import { Lock, Key, Mail, ArrowRight, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";

const PRESET_ROLES = [
  {
    role: "ADMIN",
    email: "admin@example.com",
    password: "password",
    desc: "Full access — users, content, audit logs",
  },
  {
    role: "EDITOR",
    email: "editor@example.com",
    password: "password",
    desc: "Read and write content",
  },
  {
    role: "VIEWER",
    email: "viewer@example.com",
    password: "password",
    desc: "Read-only access",
  },
];

export default function LoginPage() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("password");
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [isPending, startTransition] = useTransition();

  const handlePresetClick = (presetEmail: string, presetPass: string) => {
    setEmail(presetEmail);
    setPassword(presetPass);
    setErrorMessage(undefined);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(undefined);
    
    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    startTransition(async () => {
      const error = await loginAction(undefined, formData);
      if (error) {
        setErrorMessage(error);
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-800 flex items-center justify-center mx-auto">
            <Lock className="w-4 h-4 text-neutral-400" />
          </div>
          <h1 className="text-xl font-semibold text-neutral-100">Sign in</h1>
          <p className="text-sm text-neutral-500">
            Choose a demo role or enter credentials.
          </p>
        </div>

        {/* Role presets */}
        <div className="space-y-1.5">
          {PRESET_ROLES.map((item) => (
            <button
              key={item.role}
              type="button"
              onClick={() => handlePresetClick(item.email, item.password)}
              className={`w-full text-left px-3 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between ${
                email === item.email
                  ? "border-neutral-700 bg-neutral-900"
                  : "border-transparent hover:bg-neutral-900/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono font-medium text-neutral-400 bg-neutral-800 px-1.5 py-0.5 rounded w-14 text-center">
                  {item.role}
                </span>
                <span className="text-xs text-neutral-400">{item.desc}</span>
              </div>
              {email === item.email && (
                <ArrowRight className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
              )}
            </button>
          ))}
        </div>

        {/* Login form */}
        <Card className="border-neutral-800 bg-neutral-900/50">
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4 pt-5">
              {errorMessage && (
                <Alert variant="destructive" className="bg-red-950/30 border-red-900/40 text-red-400 py-2.5">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <AlertDescription className="text-xs">
                    {errorMessage}
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs text-neutral-400">Email</Label>
                <div className="relative">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    className="bg-neutral-950 border-neutral-800 text-sm text-neutral-100 placeholder:text-neutral-600 pl-9 py-4.5"
                  />
                  <Mail className="w-4 h-4 text-neutral-600 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="text-xs text-neutral-400">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className="bg-neutral-950 border-neutral-800 text-sm text-neutral-100 placeholder:text-neutral-600 pl-9 py-4.5"
                  />
                  <Key className="w-4 h-4 text-neutral-600 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-neutral-100 text-neutral-900 hover:bg-white text-sm font-medium py-4.5"
              >
                {isPending ? (
                  <div className="flex items-center gap-2">
                    <div className="w-3.5 h-3.5 border-2 border-neutral-400 border-t-neutral-900 rounded-full animate-spin" />
                    <span>Signing in…</span>
                  </div>
                ) : (
                  "Sign in"
                )}
              </Button>
            </CardContent>
          </form>
          <CardFooter className="justify-center border-t border-neutral-800/60 py-3">
            <p className="text-[11px] text-neutral-600">
              All demo accounts use password <code className="text-neutral-500">password</code>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
