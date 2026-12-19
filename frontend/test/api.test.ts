import { describe, expect, it, vi } from "vitest";
import { NachschubApi, NotConnectedError } from "../src/api";

function fakeHass(connected = true) {
  return {
    connected,
    language: "de",
    callService: vi.fn().mockResolvedValue(undefined),
    callWS: vi.fn().mockResolvedValue({ response: { item: { id: "new" } } }),
    connection: {
      subscribeMessage: vi.fn().mockResolvedValue(() => undefined),
    },
  };
}

describe("NachschubApi", () => {
  it("consume calls the action with item_id", async () => {
    const hass = fakeHass();
    const api = new NachschubApi(hass as never);
    await api.consume("i1");
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "consume", {
      item_id: "i1",
    });
  });

  it("passes menge and geraet as quelle", async () => {
    const hass = fakeHass();
    const api = new NachschubApi(hass as never, "Tablet");
    await api.restock("i1", 10);
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "restock", {
      item_id: "i1",
      menge: 10,
      quelle: "Tablet",
    });
  });

  it("undo without id sends only quelle-less empty data", async () => {
    const hass = fakeHass();
    await new NachschubApi(hass as never).undo();
    expect(hass.callService).toHaveBeenCalledWith("nachschub", "undo", {});
  });

  it("refuses to act when not connected, without calling the server", async () => {
    const hass = fakeHass(false);
    const api = new NachschubApi(hass as never);
    expect(api.connected).toBe(false);
    await expect(api.consume("i1")).rejects.toBeInstanceOf(NotConnectedError);
    expect(hass.callService).not.toHaveBeenCalled();
  });

  it("addItem returns the created item", async () => {
    const hass = fakeHass();
    const item = await new NachschubApi(hass as never).addItem({ name: "Mais" });
    expect(item.id).toBe("new");
    expect(hass.callWS).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "call_service",
        domain: "nachschub",
        service: "add_item",
        return_response: true,
      }),
    );
  });

  it("subscribe uses nachschub/subscribe and returns the unsubscribe fn", async () => {
    const hass = fakeHass();
    const unsub = vi.fn();
    hass.connection.subscribeMessage.mockResolvedValue(unsub);
    const cb = vi.fn();
    const off = await new NachschubApi(hass as never).subscribe(cb);
    expect(hass.connection.subscribeMessage).toHaveBeenCalledWith(cb, {
      type: "nachschub/subscribe",
    });
    expect(off).toBe(unsub);
  });
});
