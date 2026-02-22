import { useSum } from "~/utils/sum";

export default defineEventHandler(async (event) => {
  // const result = useSum(5, 10);
  await useStorage().setItem("test:a", { number: 1 });
  await useStorage().setItem("mongodb:test", { test: "test" });
  // return result;
  const session = await useSession(event, {
    password: "80d42cfb-1cd2-462c-8f17-e3237d9027e9",
  });
  session.update({
    name: "user",
  });
  const data = await useStorage("assets:server").getItem("data.json");
  const conf = useRuntimeConfig(event).api;
  return session;
});
