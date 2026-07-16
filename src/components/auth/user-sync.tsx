"use client";

import { useMutation } from "convex/react";
import { Authenticated } from "convex/react";
import { useEffect, useRef } from "react";
import { api } from "@convex/_generated/api";

export function UserSync() {
  return (
    <Authenticated>
      <UserSyncInner />
    </Authenticated>
  );
}

function UserSyncInner() {
  const syncCurrentUser = useMutation(api.users.syncCurrentUser);
  const hasSynced = useRef(false);

  useEffect(() => {
    if (hasSynced.current) return;
    hasSynced.current = true;
    syncCurrentUser().catch(console.error);
  }, [syncCurrentUser]);

  return null;
}
