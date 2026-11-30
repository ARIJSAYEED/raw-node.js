import { IncomingMessage, ServerResponse } from "http";
import productController from "../controllers/product.controller";
const routeHandler = (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;

  if (url === "/" && method === "GET") {
    //   console.log("this is root route!");
    res.writeHead(200, { "Content-type": "application/json" });
    res.end(JSON.stringify({ message: "this is root route!" }));
  } else if (url?.startsWith("/products")) {
    productController(req, res);
  } else {
    //   console.log("this route is not yet defined");
    res.writeHead(200, { "Content-type": "application/json" });
    res.end(JSON.stringify({ message: "this route is not yet defined" }));
  }
};

export default routeHandler;
