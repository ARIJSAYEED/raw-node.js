import type { IncomingMessage, ServerResponse } from "http";
import { createProduct, productService } from "../services/product.service";
import type { IProduct } from "../types/product";
import { bodyParser } from "../utils/parseBody";

const productController = async (req: IncomingMessage, res: ServerResponse) => {
  const url = req.url;
  const method = req.method;
  const urlParams = url?.split("/");
  const id =
    urlParams && urlParams[1] === "products" ? Number(urlParams[2]) : null;
  //   console.log(id);

  //   get all products
  if (url === "/products" && method === "GET") {
    // const products = [
    //   {
    //     id: 1,
    //     name: "product-01",
    //     price: 20,
    //   },
    //   {
    //     id: 2,
    //     name: "product-02",
    //     price: 40,
    //   },
    //   {
    //     id: 3,
    //     name: "product-03",
    //     price: 80,
    //   },
    // ];
    const products = productService();
    res.writeHead(200, { "Content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Product retrived successfully",
        data: products,
      }),
    );
  }

  //   get product by id
  else if (method === "GET" && id !== null) {
    const products = productService();
    const product = products.find((p: IProduct) => p.id == id);
    res.writeHead(200, { "Content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Product retrived successfully",
        data: product,
      }),
    );
  }

  //   post product
  else if (method === "POST" && url === "/products") {
    const body = await bodyParser(req);
    // console.log(body);
    const newProduct = {
      id: Date.now(),
      ...body,
    };
    // console.log(newProduct);

    const products = productService();
    products.push(newProduct);

    createProduct(products);

    res.writeHead(201, { "Content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Product Created successfully",
        data: newProduct,
      }),
    );
  }

  // edit products via put method
  else if (method === "PUT" && id !== null) {
    const body = await bodyParser(req);
    const products = productService();
    const index = products.findIndex((p: IProduct) => p.id === id);
    console.log(index);
    if (index < 0) {
      res.writeHead(404, { "Content-type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Product not found",
        }),
      );
    }

    console.log(products[index]);

    products[index] = { id: products[index].id, ...body };

    createProduct(products);

    res.writeHead(200, { "Content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Product updated successfully",
        data: products[index],
      }),
    );
  }
  // delete product
  else if (method === "DELETE" && id !== null) {
    const products = productService();
    const index = products.findIndex((p: IProduct) => p.id === id);
    console.log(index);
    if (index < 0) {
      res.writeHead(404, { "Content-type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Product not found",
        }),
      );
    }

    products.splice(index, 1);
    createProduct(products);

    res.writeHead(200, { "Content-type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Product deleted successfully",
      }),
    );
  }
};
export default productController;
