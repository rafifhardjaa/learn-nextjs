"use client";
export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <>
      <h2>An Error has occurred : {error.message}</h2>
      <button onClick={() => reset()}>Retry</button>
    </>
  );
}
