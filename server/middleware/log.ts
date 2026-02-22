export default defineEventHandler(async (event) => {
  setHeader(event, "Authorization", "custom");
});
