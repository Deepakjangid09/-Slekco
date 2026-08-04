// import { serve } from "inngest/next";
// import { inngest } from "../../../inngest/client";
// import { syncUserCreation } from "@/inngest/functions"; // ye line missing hai

// export const { GET, POST, PUT } = serve({
//   client: inngest,
//   functions: [
//     syncUserCreation,
//     syncOrderCreation,
//     syncUserDeletion
//   ],
   
// });

import { serve } from "inngest/next";
import inngest from "../../../inngest/client";
import {
  syncUserCreation,
  syncOrderCreation,
  syncUserDeletion,
} from "../../../inngest/function";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    syncUserCreation,
    syncOrderCreation,
    syncUserDeletion,
  ],
});