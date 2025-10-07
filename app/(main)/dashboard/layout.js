import { BarLoader } from "react-spinners";
import { Suspense } from "react";

export default function Layout({ children }) {
  return (
    <div className="px-5">
      <div className="flex items-center justify-between mb-8">
  <h1 className="text-6xl font-extrabold bg-gradient-to-r from-blue-500 via-teal-400 to-indigo-600 bg-clip-text text-transparent drop-shadow-xl tracking-tight animate-fadeUp">
    Industry Insights
  </h1>
  <span className="block h-6 w-6 rounded-full bg-gradient-to-br from-indigo-200 via-teal-300 to-blue-400 shadow-lg animate-pulse" />
</div>
      <Suspense
        fallback={<BarLoader className="mt-4" width={"100%"} color="gray" />}
      >
        {children}
      </Suspense>
    </div>
  );
}
