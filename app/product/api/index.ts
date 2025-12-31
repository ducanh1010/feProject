import {AbstractApiClient} from "@/lib/api-client";
import {Product} from "@/app/product/type";

export class ProductApiClient extends AbstractApiClient<Product> {
  protected endpoint = 'products';
}

export const index = new ProductApiClient();
