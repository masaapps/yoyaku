import { Suspense } from "react";

import MobileFrame from "@/components/layout/MobileFrame";
import ApplyForm from "./ApplyForm";

export default function ApplyPage() {
  return (
    <MobileFrame>
      <div className="pb-8">
        <Suspense fallback={null}>
          <ApplyForm />
        </Suspense>
      </div>
    </MobileFrame>
  );
}
