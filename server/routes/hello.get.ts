export default defineEventHandler(async () => {
  const data = await useStorage("assets:server").getItem(`data.json`);
  console.log(data);

  return data;
});
