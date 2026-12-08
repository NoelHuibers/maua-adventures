import { describe, expect, it } from "vitest";
import { chooseStage, type StageEnvironment } from "./stage-choice.ts";

const capable: StageEnvironment = {
  reducedMotion: false,
  saveData: false,
  connection: "4g",
  deviceMemory: 8,
  renderer: "ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)",
  viewportWidth: 1440,
};

describe("chooseStage", () => {
  it("starts the 3D scene with the large heightmap on a capable desktop", () => {
    expect(chooseStage(capable)).toEqual({ stage: "3d", heightmap: 1024 });
  });

  it("gives phones and 4 GB devices the small heightmap", () => {
    expect(chooseStage({ ...capable, viewportWidth: 390 })).toEqual({
      stage: "3d",
      heightmap: 512,
    });
    expect(chooseStage({ ...capable, deviceMemory: 4 })).toEqual({ stage: "3d", heightmap: 512 });
    expect(chooseStage({ ...capable, deviceMemory: undefined })).toEqual({
      stage: "3d",
      heightmap: 1024,
    });
  });

  it.each([
    [{ reducedMotion: true }, "reduced-motion"],
    [{ saveData: true }, "save-data"],
    [{ connection: "2g" }, "slow-connection"],
    [{ connection: "slow-2g" }, "slow-connection"],
    [{ deviceMemory: 2 }, "weak-device"],
    [{ deviceMemory: 0.5 }, "weak-device"],
    [{ renderer: undefined }, "no-webgl"],
    [{ renderer: "ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)))" }, "software-webgl"],
    [{ renderer: "llvmpipe (LLVM 15.0.7, 256 bits)" }, "software-webgl"],
  ] as const)("keeps the still for %o", (change, reason) => {
    expect(chooseStage({ ...capable, ...change })).toEqual({ stage: "still", reason });
  });

  it("accepts a software renderer when asked to, but nothing else", () => {
    const software = { ...capable, renderer: "SwiftShader driver" };
    expect(chooseStage(software, true)).toEqual({ stage: "3d", heightmap: 1024 });
    expect(chooseStage({ ...software, reducedMotion: true }, true).stage).toBe("still");
  });

  it("accepts a renderer that hides its name", () => {
    expect(chooseStage({ ...capable, renderer: "" }).stage).toBe("3d");
  });
});
