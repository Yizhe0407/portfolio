"use client";

import ErrorScreen from "./_components/ErrorScreen";

export default function Error(props: { error: unknown; retry: () => void }) {
  return <ErrorScreen {...props} />;
}
