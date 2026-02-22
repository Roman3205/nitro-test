import MongoDbDriver from "unstorage/drivers/mongodb";

export default defineNitroPlugin(() => {
  const storage = useStorage();

  const driver = MongoDbDriver({
    connectionString: useRuntimeConfig().dbUri,
    collectionName: "files",
    databaseName: "test",
  });

  return storage.mount("mongodb", driver);
});
