export interface Picture {
  public_id: string | null;
  url: string | null;
}

export interface CreateBasicProduct {
  name: string;
  price: number;
  inventory_id: string;
  folder_id: string;
}
export interface UpdateBasicProduct {
  product_id: string;
  picture_id: string;
  picture_url: string;
  name: string;
  price: number;
  folder_id: string;
  inventory_id: string;
}

export interface StatusMessage {
  code: number;
  message: string;
}

export interface BasicProduct {
  picture: Picture;
  uuid: string;
  mid: string;
  name: string;
  price: number;
  create_by: string;
  inventory_id: string;
  folder_id: string;
  createdAt: string;
  updatedAt: string;
}
