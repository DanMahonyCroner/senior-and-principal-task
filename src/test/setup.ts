import { afterAll, afterEach, beforeAll } from "vitest";
import { server } from "@/test/server";

beforeAll(() => server.listen({ onUnhandledFrame: "error" }));
afterEach(() => server.restoreHandlers());
afterAll(() => server.close());
