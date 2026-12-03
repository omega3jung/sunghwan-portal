// @vitest-environment jsdom

import { expect, it, vi } from "vitest";

import { preferenceKeys } from "./preferenceKeys";
import { userPreferenceRepo } from "./repo";

vi.mock("./api", () => ({ userPreferenceApi: {} }));

it("returns null on the first demo visit and reads the preference after it is saved", async () => {
  const lookup = {
    isRemote: false,
    preferenceKey: preferenceKeys.home.preference,
  };
  const data = {
    preferenceKey: lookup.preferenceKey,
    preferenceMeta: { language: "ko" },
  };

  localStorage.clear();
  await expect(userPreferenceRepo.get(lookup)).resolves.toBeNull();

  await userPreferenceRepo.create({ isRemote: false, data });
  await expect(userPreferenceRepo.get(lookup)).resolves.toEqual(data);
});
