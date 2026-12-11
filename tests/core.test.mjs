import assert from "node:assert/strict";
import test from "node:test";
import { buildFilmSearchQuery } from "../src/helpers/BuildFilmSearchQuery.ts";
import getColorRaiting from "../src/helpers/GetColorRaiting.ts";
import { validateResponse } from "../src/api/ValidateResponse.ts";

test("buildFilmSearchQuery encodes reserved characters and spaces", () => {
  const query = buildFilmSearchQuery("Dune & Dust");
  assert.equal(new URLSearchParams(query).get("title"), "Dune & Dust");
  assert.equal(query.includes("& Dust"), false);
});

test("getColorRaiting maps rating boundaries to the expected colors", () => {
  assert.equal(getColorRaiting(8), "rgba(165, 148, 0, 1)");
  assert.equal(getColorRaiting(7), "rgba(48, 142, 33, 1)");
  assert.equal(getColorRaiting(4), "rgba(119, 119, 119, 1)");
  assert.equal(getColorRaiting(3.9), "rgba(200, 32, 32, 1)");
});

test("validateResponse returns successful responses unchanged", async () => {
  const response = new Response("ok", { status: 200 });
  assert.equal(await validateResponse(response), response);
});

test("validateResponse rejects failed responses with the response body", async () => {
  const response = new Response("Request failed", { status: 500 });
  await assert.rejects(validateResponse(response), {
    name: "Error",
    message: "Request failed",
  });
});
