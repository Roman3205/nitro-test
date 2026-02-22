const router = createRouter();
import fs from "node:fs";
router.get(
  "/test",
  defineEventHandler((event) => {
    return sendStream(
      event,
      fs.createReadStream("photo_2024-04-27_09-17-43.jpg")
    );
  })
);

router.get(
  "/time",
  defineEventHandler(
    async (event) => {
      return String(Date.now());
    }
    // {
    //   maxAge: 10,
    //   name: "getAccessToken",
    //   getKey: () => "default",
    //   swr: true,
    // }
  )
);

router.post(
  "/post",
  defineEventHandler((event) => "hello")
);
router.use("/nested/**", useBase("/nested", router.handler));
export default useBase("/nested", router.handler);
