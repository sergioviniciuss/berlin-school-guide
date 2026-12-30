import { z } from "zod";

// z.url() alone accepts any scheme, including `javascript:` and `data:`.
// These values are rendered as links, so only web URLs are allowed.
export const webUrlSchema = z.url({ protocol: /^https?$/ });
