import { chain } from "@/middlewares/chain";
import { withLocale } from "@/middlewares/withLocale";

const middlewares = [withLocale];

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};

export default chain(middlewares);
