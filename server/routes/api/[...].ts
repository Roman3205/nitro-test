export default eventHandler(async (event) => {
  const payload = { a: 1 };
  const { result } = await runTask("payload", {
    payload,
    context: {
      a: 1,
    },
  });
  return result;
});
