export interface TypeIdsBase {
  inventory_id?: string;
  uuid: string;
  _id: string;
  __v: 0;
}

export interface TypeDataBasic {
  name: string;
  description: string;
  creation_date: string;
  create_by: string;
  createdAt: string | Date;
  updatedAt: string | Date;
}
