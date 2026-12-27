import type { InstanceInfo } from "@/state/store";

export const HOUSHIAR_PRESET = { name: "Houshiar", url: "https://api.houshiar-ai.ir/v1" } as const;

export function isHoushiar(instance: InstanceInfo): boolean {
  return instance.instanceId === "houshiar" || (instance.driverKind === "openai-compat" && instance.url?.replace(/\/+$/, "") === HOUSHIAR_PRESET.url);
}

/** A server added from Settings → API keys → Other; matches the server's ADDED_ENDPOINT_PREFIX. */
export function isAddedServer(instance: InstanceInfo): boolean {
  return instance.driverKind === "openai-compat" && instance.instanceId.startsWith("openai-compat-");
}

export function addedServers(instances: readonly InstanceInfo[]): Array<InstanceInfo & {
  url?: string; managedModels?: string[];
  /** Its saved key is Ollama's placeholder, which the server keeps on any address. */
  placeholderKey?: boolean;
}> {
  return instances.filter(isAddedServer);
}
