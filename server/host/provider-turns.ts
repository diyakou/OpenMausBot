import type { DirectTurnDispatchClaim } from "./dispatch-claims.ts";
import type { RoomSpeaker } from "./room-speaker.ts";

export function providerTurns(
  running: ReadonlyMap<string, { instanceId: string }>,
  claims: ReadonlyMap<string, DirectTurnDispatchClaim>,
  speakers: ReadonlyMap<string, RoomSpeaker>,
  selected: (botId: string, threadId: string) => string | undefined,
) {
  function threadEngineId(botId: string, threadId: string): string | undefined {
    const speaker = speakers.get(threadId);
    const speaking = (speaker?.botId ?? botId) === botId;
    const claim = claims.get(threadId);
    const claimed = claim?.botId === botId ? claim.instanceId : speaking ? speaker?.instanceId : undefined;
    return (speaking ? running.get(threadId)?.instanceId : undefined) ?? claimed ?? selected(botId, threadId);
  }

  function providerHasLiveTurn(instanceId: string): boolean {
    return [...running.values()].some((engine) => engine.instanceId === instanceId)
      || [...claims.values()].some(({ botId, threadId }) => threadEngineId(botId, threadId) === instanceId)
      || [...speakers].some(([threadId, { botId }]) => threadEngineId(botId, threadId) === instanceId);
  }

  return { threadEngineId, providerHasLiveTurn };
}
