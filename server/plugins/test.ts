export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("request", (event) => {
    console.log(event.node.req.headers["user-agent"]);
  });
});
