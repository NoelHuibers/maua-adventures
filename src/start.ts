import { createCsrfMiddleware, createStart } from "@tanstack/react-start";

/** Server functions are same-origin calls; a cross-site call gets 403. */
export const startInstance = createStart(() => ({
  requestMiddleware: [
    createCsrfMiddleware({ filter: ({ handlerType }) => handlerType === "serverFn" }),
  ],
}));
