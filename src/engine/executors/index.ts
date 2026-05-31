import { triggerNodeExecutor } from "./trigger.executor";
import { httpExecutor } from "./https.executor";
import { aiExecutor } from "./ai.executor";

export const executorRegistry: Record<string, any> = {
  trigger: triggerNodeExecutor,
  http: httpExecutor,
  ai: aiExecutor,
};
