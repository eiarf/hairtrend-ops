"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Scissors } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UserRole } from "@/types/hairtrend";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@hairtrend.id");
  const [password, setPassword] = useState("demo123456");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function fillDemoAccount(role: UserRole) {
    setErrorMessage(null);
    if (role === "admin") {
      setEmail("admin@hairtrend.id");
      setPassword("demo123456");
      return;
    }
    setEmail("kemang@hairtrend.id");
    setPassword("demo123456");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail || !password.trim()) {
      setErrorMessage("Email dan kata sandi wajib diisi.");
      return;
    }

    setErrorMessage(null);
    const role: UserRole = trimmedEmail.includes("kemang")
      ? "branch_manager"
      : "admin";
    router.push(`/dashboard?role=${role}`);
  }

  return (
    <Card className="w-full max-w-md shadow-sm">
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <Scissors className="size-4 text-primary" aria-hidden="true" />
          <span>Portal Internal Multi-Cabang</span>
        </div>
        <CardTitle className="text-xl font-semibold">
          Masuk ke HairTrend Ops
        </CardTitle>
        <CardDescription>
          Shell statis Hari 1 (data dummy). Autentikasi Supabase Auth akan
          dihubungkan di tahap berikutnya.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit}
          aria-labelledby="login-heading"
          className="space-y-4"
        >
          <span id="login-heading" className="sr-only">
            Formulir Masuk HairTrend Ops
          </span>

          <div className="space-y-1.5">
            <Label htmlFor="email">
              Email Kerja <span aria-hidden="true">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              autoComplete="username"
              spellCheck={false}
              autoCapitalize="none"
              autoCorrect="off"
              enterKeyHint="next"
              required
              placeholder="nama@hairtrend.id"
              aria-describedby="email-hint"
            />
            <p id="email-hint" className="text-xs text-muted-foreground">
              Gunakan akun demo HQ atau Manager Cabang Kemang di bawah.
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="password">
              Kata Sandi <span aria-hidden="true">*</span>
            </Label>
            <div className="relative flex items-center">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                autoComplete="current-password"
                enterKeyHint="done"
                required
                minLength={6}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={
                  showPassword
                    ? "Sembunyikan kata sandi"
                    : "Tampilkan kata sandi"
                }
                className="absolute right-2 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {errorMessage ? (
            <div
              role="alert"
              aria-live="polite"
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
            >
              {errorMessage}
            </div>
          ) : null}

          <Button type="submit" size="lg" className="w-full">
            <Lock className="size-4" aria-hidden="true" />
            <span>Masuk ke Dashboard</span>
          </Button>
        </form>
      </CardContent>

      <CardFooter className="flex flex-col items-stretch gap-2">
        <span className="text-xs font-medium text-muted-foreground">
          Pilih Cepat Akun Demo:
        </span>
        <div className="grid grid-cols-2 gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fillDemoAccount("admin")}
          >
            Admin HQ
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fillDemoAccount("branch_manager")}
          >
            Manager Kemang
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
