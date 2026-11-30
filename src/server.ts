import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import routeHandler from "./routes/route";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    // console.log("request :",req);
    // console.log("response :", res);
    // console.log(req.url);
    // console.log(req.method);

    routeHandler(req, res);
  },
);

server.listen(5000, () => {
  console.log("server is running!!");
});
