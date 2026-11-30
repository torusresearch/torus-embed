import Web3Auth from "@web3auth/ws-embed";
import { describe, expect, it, vi } from "vite-plus/test";

import Torus from "../src";

describe("Torus", () => {
  it("extends the ws-embed client", () => {
    const torus = new Torus();

    expect(torus).toBeInstanceOf(Web3Auth);
    expect(typeof torus.init).toBe("function");
    expect(typeof torus.login).toBe("function");
  });

  it("keeps caller chains and forces the embed login mode", async () => {
    const baseInit = vi.spyOn(Web3Auth.prototype, "init").mockResolvedValue(undefined);
    const chains = [{ chainId: "0x89" }] as never;

    await new Torus().init({ chainId: "0x89", chains, loginMode: "popup" } as never);

    expect(baseInit).toHaveBeenCalledWith(expect.objectContaining({ chainId: "0x89", chains, confirmationStrategy: "default", loginMode: "embed" }));
    baseInit.mockRestore();
  });

  it("does not support session id login", async () => {
    await expect(new Torus().loginWithSessionId(undefined as never)).rejects.toThrow("Not implemented");
  });
});
