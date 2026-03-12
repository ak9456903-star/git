
"use client";

import { useState, useEffect } from "react";

/**
 * Simplified auth hook that provides a persistent guest session.
 * This effectively removes the need for a real login system while keeping the app functional.
 */
export function useAuth() {
  // We provide a static guest user to keep the rest of the application logic (like history) working.
  return { 
    user: { 
      uid: 'guest-user', 
      email: 'guest@creator.ai',
      displayName: 'Guest Creator'
    }, 
    loading: false 
  };
}
