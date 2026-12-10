"use client";

import { useState } from "react";
import { LogIn, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { AuthModal } from "./AuthModal";
import { signOut } from "@/app/actions";

export default function AuthButton({ user }) {
  const [showAuthModal, setShowAuthModal] = useState(false);

  if (user) {
    return (
      <div className="flex items-center gap-2">
        {user.email && (
          <span className="hidden max-w-48 truncate text-sm text-muted-foreground sm:block">
            {user.email}
          </span>
        )}
        <form action={signOut}>
          <Button variant="ghost" size="sm" type="submit">
            <LogOut />
            Sign out
          </Button>
        </form>
      </div>
    );
  }

  return (
    <>
      <Button size="sm" onClick={() => setShowAuthModal(true)}>
        <LogIn />
        Sign in
      </Button>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  );
}
